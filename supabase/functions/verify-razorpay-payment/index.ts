import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.47.10';
import { z } from 'https://esm.sh/zod@3.24.1';
import { getCorsHeaders } from '../_shared/cors.ts';
import { sendResendEmail } from '../_shared/email.ts';

const VerifySchema = z.object({
  order_no: z.string().min(4),
  razorpay_order_id: z.string().min(4),
  razorpay_payment_id: z.string().min(4),
  razorpay_signature: z.string().min(10),
});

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
  const cors = getCorsHeaders(req);
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });

  try {
    const body = await req.json();
    const parsed = VerifySchema.safeParse(body);
    if (!parsed.success) {
      return new Response(JSON.stringify({ error: 'Invalid payment verification payload' }), {
        status: 400,
        headers: { ...cors, 'Content-Type': 'application/json' },
      });
    }

    const { order_no, razorpay_order_id, razorpay_payment_id, razorpay_signature } = parsed.data;
    const secret = Deno.env.get('RAZORPAY_KEY_SECRET');
    if (!secret) {
      return new Response(JSON.stringify({ error: 'Razorpay secret not configured' }), {
        status: 500,
        headers: { ...cors, 'Content-Type': 'application/json' },
      });
    }

    const expected = await hmacSha256Hex(secret, `${razorpay_order_id}|${razorpay_payment_id}`);
    if (expected !== razorpay_signature) {
      return new Response(JSON.stringify({ error: 'Invalid payment signature' }), {
        status: 400,
        headers: { ...cors, 'Content-Type': 'application/json' },
      });
    }

    const admin = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    );

    const { data: order } = await admin
      .from('orders')
      .select('id, order_no, guest_name, guest_email, total')
      .eq('order_no', order_no)
      .single();

    if (!order) {
      return new Response(JSON.stringify({ error: 'Order not found' }), {
        status: 404,
        headers: { ...cors, 'Content-Type': 'application/json' },
      });
    }

    const { data: didFinalize, error: finErr } = await admin.rpc('finalize_paid_order', {
      p_order_id: order.id,
      p_payment_id: razorpay_payment_id,
      p_signature: razorpay_signature,
      p_raw_payload: parsed.data,
    });

    if (finErr) {
      return new Response(JSON.stringify({ error: finErr.message }), {
        status: 409,
        headers: { ...cors, 'Content-Type': 'application/json' },
      });
    }

    if (didFinalize) {
      await admin
        .from('invoices')
        .upsert(
          {
            order_id: order.id,
            invoice_no: `INV-${order.order_no}`,
            invoice_type: 'tax_invoice',
          },
          { onConflict: 'invoice_no' }
        );

      const adminEmail = Deno.env.get('ADMIN_NOTIFICATION_EMAIL') || 'Sunleafspices.2026@gmail.com';
      await sendResendEmail({
        to: [order.guest_email, adminEmail],
        subject: `Payment Received & Order Confirmed: ${order.order_no} — Sunleaf Spices`,
        html: `<h2>Payment Confirmed — ${order.order_no}</h2>
               <p>Dear ${order.guest_name}, we received your online payment of <strong>Rs ${order.total}</strong> (Payment ID: ${razorpay_payment_id}).</p>
               <p>Your GST Tax Invoice is ready on your Order Success &amp; Tracking page.</p>`,
      });
    }

    return new Response(
      JSON.stringify({ verified: true, order_no: order.order_no }),
      { status: 200, headers: { ...cors, 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    console.error('verify-razorpay-payment error:', err);
    return new Response(JSON.stringify({ error: 'Payment verification error' }), {
      status: 500,
      headers: { ...cors, 'Content-Type': 'application/json' },
    });
  }
});
