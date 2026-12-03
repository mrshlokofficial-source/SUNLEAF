import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.47.10';
import { z } from 'https://esm.sh/zod@3.24.1';
import { getCorsHeaders } from '../_shared/cors.ts';
import { sendResendEmail } from '../_shared/email.ts';

const QuoteActionSchema = z.discriminatedUnion('action', [
  z.object({
    action: z.literal('get'),
    token: z.string().min(10),
  }),
  z.object({
    action: z.literal('message'),
    token: z.string().min(10),
    sender_name: z.string().min(2).max(120),
    message: z.string().min(2).max(2000),
  }),
  z.object({
    action: z.literal('decline'),
    token: z.string().min(10),
    reason: z.string().max(500).optional(),
  }),
  z.object({
    action: z.literal('accept'),
    token: z.string().min(10),
    payment_method: z.enum(['razorpay', 'bank_transfer', 'credit_terms']),
    shipping_address: z.object({
      line1: z.string().min(4),
      city: z.string().min(2),
      state: z.string().min(2),
      pincode: z.string().min(4),
      country: z.string().min(2),
    }),
  }),
]);

Deno.serve(async (req) => {
  const cors = getCorsHeaders(req);
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });

  try {
    const body = await req.json();
    const parsed = QuoteActionSchema.safeParse(body);
    if (!parsed.success) {
      return new Response(JSON.stringify({ error: 'Invalid request' }), {
        status: 400,
        headers: { ...cors, 'Content-Type': 'application/json' },
      });
    }

    const admin = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    );

    const { data: quote, error: qErr } = await admin
      .from('quote_requests')
      .select('*, items:quote_items(*), messages:quote_messages(*)')
      .eq('token', parsed.data.token)
      .single();

    if (qErr || !quote) {
      return new Response(JSON.stringify({ error: 'Quote not found' }), {
        status: 404,
        headers: { ...cors, 'Content-Type': 'application/json' },
      });
    }

    if (parsed.data.action === 'get') {
      return new Response(JSON.stringify({ quote }), {
        status: 200,
        headers: { ...cors, 'Content-Type': 'application/json' },
      });
    }

    const adminEmail = Deno.env.get('ADMIN_NOTIFICATION_EMAIL') || 'Sunleafspices.2026@gmail.com';

    if (parsed.data.action === 'message') {
      await admin.from('quote_messages').insert({
        quote_id: quote.id,
        sender_role: 'buyer',
        sender_name: parsed.data.sender_name,
        message: parsed.data.message,
      });

      if (quote.status === 'quoted') {
        await admin
          .from('quote_requests')
          .update({ status: 'negotiating' })
          .eq('id', quote.id);
      }

      await sendResendEmail({
        to: adminEmail,
        subject: `Quote Message on ${quote.ref_no} from ${quote.company_name}`,
        html: `<p><strong>${parsed.data.sender_name}:</strong> ${parsed.data.message}</p>`,
      });

      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { ...cors, 'Content-Type': 'application/json' },
      });
    }

    if (parsed.data.action === 'decline') {
      await admin
        .from('quote_requests')
        .update({ status: 'rejected' })
        .eq('id', quote.id);

      if (parsed.data.reason) {
        await admin.from('quote_messages').insert({
          quote_id: quote.id,
          sender_role: 'buyer',
          sender_name: quote.contact_name,
          message: `Declined quote: ${parsed.data.reason}`,
        });
      }

      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { ...cors, 'Content-Type': 'application/json' },
      });
    }

    // ACCEPT & CONVERT TO ORDER
    if (!['quoted', 'negotiating', 'accepted'].includes(quote.status)) {
      return new Response(
        JSON.stringify({ error: 'This quote must be priced by admin before accepting.' }),
        { status: 400, headers: { ...cors, 'Content-Type': 'application/json' } }
      );
    }

    if (quote.converted_order_id) {
      const { data: existingOrd } = await admin
        .from('orders')
        .select('*')
        .eq('id', quote.converted_order_id)
        .single();
      return new Response(JSON.stringify({ order: existingOrd }), {
        status: 200,
        headers: { ...cors, 'Content-Type': 'application/json' },
      });
    }

    // Verify credit_terms eligibility if selected
    if (parsed.data.payment_method === 'credit_terms') {
      let creditAllowed = false;
      if (quote.user_id) {
        const { data: prof } = await admin
          .from('profiles')
          .select('credit_approved')
          .eq('id', quote.user_id)
          .maybeSingle();
        creditAllowed = Boolean(prof?.credit_approved);
      }
      if (!creditAllowed) {
        return new Response(
          JSON.stringify({ error: 'Credit terms are available only for approved business accounts.' }),
          { status: 403, headers: { ...cors, 'Content-Type': 'application/json' } }
        );
      }
    }

    // Recompute totals strictly from DB quote_items
    let subtotal = 0;
    let gst = 0;
    const orderItemsPayload: Record<string, unknown>[] = [];
    for (const qi of quote.items ?? []) {
      const unit = Number(qi.quoted_unit_price ?? qi.indicative_unit_price);
      const lineTotal = Number((unit * qi.qty).toFixed(2));
      const lineGst = Number(((lineTotal * Number(qi.gst_rate ?? 5)) / 100).toFixed(2));
      subtotal += lineTotal;
      gst += lineGst;

      const { data: vRow } = await admin
        .from('product_variants')
        .select('sku')
        .eq('id', qi.variant_id)
        .single();

      orderItemsPayload.push({
        product_id: qi.product_id,
        variant_id: qi.variant_id,
        product_name: qi.product_name,
        pack_label: qi.pack_label,
        sku: vRow?.sku || 'BULK-SKU',
        qty: qi.qty,
        unit_price: unit,
        gst_rate: Number(qi.gst_rate ?? 5),
        line_total: lineTotal,
      });
    }

    const shipping = Number(quote.quoted_shipping ?? 0);
    const total = Number((subtotal + gst + shipping).toFixed(2));
    const orderNo = `SLB-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;

    const { data: orderId, error: ordErr } = await admin.rpc('create_order_atomic', {
      p_order_no: orderNo,
      p_user_id: quote.user_id,
      p_order_type: 'bulk',
      p_guest_name: `${quote.contact_name} (${quote.company_name})`,
      p_guest_email: quote.email,
      p_guest_phone: quote.phone,
      p_address_snapshot: parsed.data.shipping_address,
      p_subtotal: subtotal,
      p_discount: 0,
      p_shipping: shipping,
      p_gst: gst,
      p_total: total,
      p_coupon_code: null,
      p_payment_method: parsed.data.payment_method,
      p_payment_status: 'pending',
      p_notes: `Converted from Bulk Quote ${quote.ref_no}`,
      p_quote_id: quote.id,
      p_items: orderItemsPayload,
      p_decrement_stock: parsed.data.payment_method !== 'razorpay',
    });

    if (ordErr || !orderId) throw ordErr || new Error('Order conversion failed');

    await admin
      .from('quote_requests')
      .update({ status: 'converted', converted_order_id: orderId })
      .eq('id', quote.id);

    await admin.from('invoices').insert({
      order_id: orderId,
      invoice_no: `PRO-${orderNo}`,
      invoice_type: 'proforma',
    });

    if (parsed.data.payment_method === 'razorpay') {
      const rzpKeyId = Deno.env.get('RAZORPAY_KEY_ID');
      const rzpKeySecret = Deno.env.get('RAZORPAY_KEY_SECRET');
      if (!rzpKeyId || !rzpKeySecret) {
        return new Response(JSON.stringify({ error: 'Razorpay not configured' }), {
          status: 500,
          headers: { ...cors, 'Content-Type': 'application/json' },
        });
      }

      const advancePct = Number(quote.advance_percent ?? 100);
      const payableNow = Number(((total * advancePct) / 100).toFixed(2));

      const rzpRes = await fetch('https://api.razorpay.com/v1/orders', {
        method: 'POST',
        headers: {
          Authorization: `Basic ${btoa(`${rzpKeyId}:${rzpKeySecret}`)}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: Math.round(payableNow * 100),
          currency: 'INR',
          receipt: orderNo,
          notes: { quote_ref: quote.ref_no, advance_percent: advancePct },
        }),
      });
      const rzpOrder = await rzpRes.json();

      await admin.from('payments').insert({
        order_id: orderId,
        provider: 'razorpay',
        razorpay_order_id: rzpOrder.id,
        amount: payableNow,
        currency: 'INR',
        status: 'created',
        raw_payload: rzpOrder,
      });

      return new Response(
        JSON.stringify({
          mode: 'razorpay',
          order_no: orderNo,
          total,
          payable_now: payableNow,
          advance_percent: advancePct,
          razorpay_order_id: rzpOrder.id,
          razorpay_key_id: rzpKeyId,
          amount_paise: rzpOrder.amount,
        }),
        { status: 200, headers: { ...cors, 'Content-Type': 'application/json' } }
      );
    }

    await sendResendEmail({
      to: [quote.email, adminEmail],
      subject: `Bulk Quote ${quote.ref_no} Converted to Order ${orderNo}`,
      html: `<p>Bulk order <strong>${orderNo}</strong> created for Rs ${total} via ${parsed.data.payment_method}.</p>`,
    });

    return new Response(
      JSON.stringify({ mode: parsed.data.payment_method, order_no: orderNo, total }),
      { status: 200, headers: { ...cors, 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    console.error('quote-action error:', err);
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : 'Quote action failed' }),
      { status: 500, headers: { ...cors, 'Content-Type': 'application/json' } }
    );
  }
});
