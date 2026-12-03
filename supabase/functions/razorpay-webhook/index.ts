import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.47.10';
import { sendResendEmail } from '../_shared/email.ts';

async function hmacSha256Hex(secret: string, message: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(message));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

Deno.serve(async (req) => {
  if (req.method !== 'POST') {
    return new Response('Method Not Allowed', { status: 405 });
  }

  try {
    const webhookSecret = Deno.env.get('RAZORPAY_WEBHOOK_SECRET');
    if (!webhookSecret) {
      return new Response('Webhook secret missing', { status: 500 });
    }

    const rawBody = await req.text();
    const signature = req.headers.get('x-razorpay-signature') || '';
    const expected = await hmacSha256Hex(webhookSecret, rawBody);

    if (expected !== signature) {
      return new Response('Invalid webhook signature', { status: 401 });
    }

    const event = JSON.parse(rawBody);
    const admin = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    );

    const paymentEntity = event?.payload?.payment?.entity;
    const rzpOrderId = paymentEntity?.order_id as string | undefined;
    const rzpPaymentId = paymentEntity?.id as string | undefined;

    if (!rzpOrderId) {
      return new Response(JSON.stringify({ received: true }), { status: 200 });
    }

    const { data: paymentRow } = await admin
      .from('payments')
      .select('order_id')
      .eq('razorpay_order_id', rzpOrderId)
      .maybeSingle();

    if (!paymentRow?.order_id) {
      return new Response(JSON.stringify({ received: true, note: 'Order not matched' }), { status: 200 });
    }

    if (event.event === 'payment.captured' || event.event === 'order.paid') {
      const { data: didFinalize } = await admin.rpc('finalize_paid_order', {
        p_order_id: paymentRow.order_id,
        p_payment_id: rzpPaymentId ?? null,
        p_signature: signature,
        p_raw_payload: event,
      });

      if (didFinalize) {
        const { data: ord } = await admin
          .from('orders')
          .select('order_no, guest_name, guest_email, total')
          .eq('id', paymentRow.order_id)
          .single();

        if (ord) {
          await admin.from('invoices').upsert(
            {
              order_id: paymentRow.order_id,
              invoice_no: `INV-${ord.order_no}`,
              invoice_type: 'tax_invoice',
            },
            { onConflict: 'invoice_no' }
          );

          const adminEmail = Deno.env.get('ADMIN_NOTIFICATION_EMAIL') || 'Sunleafspices.2026@gmail.com';
          await sendResendEmail({
            to: [ord.guest_email, adminEmail],
            subject: `Payment Captured: ${ord.order_no} — Sunleaf Spices`,
            html: `<p>Webhook verified payment of Rs ${ord.total} for order ${ord.order_no}.</p>`,
          });
        }
      }
    } else if (event.event === 'payment.failed') {
      await admin
        .from('orders')
        .update({ payment_status: 'failed' })
        .eq('id', paymentRow.order_id)
        .eq('payment_status', 'pending');

      await admin
        .from('payments')
        .update({ status: 'failed', raw_payload: event })
        .eq('order_id', paymentRow.order_id);
    }

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('razorpay-webhook error:', err);
    return new Response('Webhook error', { status: 500 });
  }
});
