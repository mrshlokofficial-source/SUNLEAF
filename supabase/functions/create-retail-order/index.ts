import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.47.10';
import { z } from 'https://esm.sh/zod@3.24.1';
import { getCorsHeaders } from '../_shared/cors.ts';
import { checkRateLimit, verifyTurnstileToken } from '../_shared/rateLimit.ts';
import { sendResendEmail } from '../_shared/email.ts';

const OrderRequestSchema = z.object({
  items: z
    .array(
      z.object({
        variant_id: z.string().uuid(),
        qty: z.number().int().min(1).max(500),
      })
    )
    .min(1)
    .max(50),
  customer: z.object({
    full_name: z.string().min(2).max(120),
    email: z.string().email().max(180),
    phone: z.string().min(8).max(20),
    line1: z.string().min(4).max(240),
    line2: z.string().max(240).optional().nullable(),
    city: z.string().min(2).max(100),
    state: z.string().min(2).max(100),
    pincode: z.string().regex(/^[1-9][0-9]{5}$/, 'Invalid Indian 6-digit pincode'),
    country: z.string().default('India'),
  }),
  coupon_code: z.string().max(40).optional().nullable(),
  payment_method: z.enum(['razorpay', 'cod']),
  notes: z.string().max(500).optional().nullable(),
  honeypot: z.string().optional(),
  turnstile_token: z.string().optional().nullable(),
});

Deno.serve(async (req) => {
  const cors = getCorsHeaders(req);
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });

  try {
    const ip = req.headers.get('x-forwarded-for') || 'unknown';
    if (!checkRateLimit(`order:${ip}`, 10, 60_000)) {
      return new Response(JSON.stringify({ error: 'Too many requests. Please wait a minute.' }), {
        status: 429,
        headers: { ...cors, 'Content-Type': 'application/json' },
      });
    }

    const body = await req.json();
    const parsed = OrderRequestSchema.safeParse(body);
    if (!parsed.success) {
      return new Response(
        JSON.stringify({ error: 'Invalid order details', details: parsed.error.flatten() }),
        { status: 400, headers: { ...cors, 'Content-Type': 'application/json' } }
      );
    }

    const data = parsed.data;
    if (data.honeypot && data.honeypot.trim().length > 0) {
      return new Response(JSON.stringify({ error: 'Bot submission rejected' }), {
        status: 400,
        headers: { ...cors, 'Content-Type': 'application/json' },
      });
    }

    const turnstileOk = await verifyTurnstileToken(data.turnstile_token);
    if (!turnstileOk) {
      return new Response(JSON.stringify({ error: 'Verification failed. Please retry.' }), {
        status: 400,
        headers: { ...cors, 'Content-Type': 'application/json' },
      });
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const admin = createClient(supabaseUrl, serviceKey);

    // Optional logged-in user identification
    let userId: string | null = null;
    const authHeader = req.headers.get('Authorization');
    if (authHeader?.startsWith('Bearer ')) {
      const token = authHeader.replace('Bearer ', '');
      const { data: userRes } = await admin.auth.getUser(token);
      userId = userRes.user?.id ?? null;
    }

    // Fetch variants & product metadata strictly from DB (never trust browser prices)
    const variantIds = data.items.map((i) => i.variant_id);
    const { data: variants, error: varErr } = await admin
      .from('product_variants')
      .select('id, product_id, sku, pack_label, weight_g, price, stock, moq_retail, active, product:products(id, name, gst_rate, status)')
      .in('id', variantIds);

    if (varErr || !variants || variants.length === 0) {
      return new Response(JSON.stringify({ error: 'Selected products could not be verified.' }), {
        status: 400,
        headers: { ...cors, 'Content-Type': 'application/json' },
      });
    }

    const variantMap = new Map(variants.map((v) => [v.id, v]));
    let subtotal = 0;
    let totalWeightG = 0;
    let gstComponent = 0;
    const orderItemsPayload: Record<string, unknown>[] = [];

    for (const reqItem of data.items) {
      const v = variantMap.get(reqItem.variant_id) as Record<string, unknown> | undefined;
      const prod = v?.product as { id: string; name: string; gst_rate: number; status: string } | undefined;
      if (!v || !prod || !v.active || prod.status !== 'published') {
        return new Response(JSON.stringify({ error: 'An item in your cart is unavailable.' }), {
          status: 400,
          headers: { ...cors, 'Content-Type': 'application/json' },
        });
      }
      if (Number(v.stock) < reqItem.qty) {
        return new Response(
          JSON.stringify({ error: `Insufficient stock for ${prod.name} (${v.pack_label}).` }),
          { status: 409, headers: { ...cors, 'Content-Type': 'application/json' } }
        );
      }

      const unitPrice = Number(v.price);
      const gstRate = Number(prod.gst_rate ?? 5);
      const lineTotal = Number((unitPrice * reqItem.qty).toFixed(2));
      const lineGst = Number(((lineTotal * gstRate) / (100 + gstRate)).toFixed(2));

      subtotal += lineTotal;
      gstComponent += lineGst;
      totalWeightG += Number(v.weight_g || 100) * reqItem.qty;

      orderItemsPayload.push({
        product_id: prod.id,
        variant_id: v.id,
        product_name: prod.name,
        pack_label: v.pack_label,
        sku: v.sku,
        qty: reqItem.qty,
        unit_price: unitPrice,
        gst_rate: gstRate,
        line_total: lineTotal,
      });
    }

    // Load settings
    const { data: settingsRows } = await admin.from('settings').select('key, value');
    const settings: Record<string, unknown> = {};
    for (const r of settingsRows ?? []) settings[r.key] = r.value;

    const freeShippingThreshold = Number(settings.free_shipping_threshold ?? 799);
    const codLimit = Number(settings.cod_limit ?? 2500);
    const codEnabled = settings.cod_enabled !== false;

    // Coupon calculation
    let discount = 0;
    let appliedCoupon: string | null = null;
    if (data.coupon_code && data.coupon_code.trim()) {
      const code = data.coupon_code.trim().toUpperCase();
      const { data: coupon } = await admin
        .from('coupons')
        .select('*')
        .eq('code', code)
        .eq('active', true)
        .maybeSingle();

      if (coupon && subtotal >= Number(coupon.min_order_amount ?? 0)) {
        const now = Date.now();
        const afterStart = !coupon.valid_from || new Date(coupon.valid_from).getTime() <= now;
        const beforeEnd = !coupon.valid_until || new Date(coupon.valid_until).getTime() >= now;
        const withinLimit = !coupon.usage_limit || Number(coupon.used_count) < Number(coupon.usage_limit);

        if (afterStart && beforeEnd && withinLimit) {
          if (coupon.discount_type === 'percent') {
            discount = (subtotal * Number(coupon.discount_value)) / 100;
            if (coupon.max_discount) discount = Math.min(discount, Number(coupon.max_discount));
          } else {
            discount = Number(coupon.discount_value);
          }
          discount = Number(Math.min(discount, subtotal).toFixed(2));
          appliedCoupon = code;
        }
      }
    }

    // Shipping calculation
    const { data: rules } = await admin
      .from('shipping_rules')
      .select('*')
      .eq('active', true);

    const matchedRule =
      (rules ?? []).find(
        (r) =>
          (r.pincode_prefix && data.customer.pincode.startsWith(r.pincode_prefix)) ||
          (r.state && r.state.toLowerCase() === data.customer.state.toLowerCase())
      ) ?? (rules ?? []).find((r) => !r.state && !r.pincode_prefix);

    let shipping = 0;
    if (subtotal - discount < freeShippingThreshold) {
      const baseRate = Number(matchedRule?.base_rate ?? 75);
      const perKg = Number(matchedRule?.per_kg_rate ?? 35);
      const extraKg = Math.max(0, Math.ceil((totalWeightG - 1000) / 1000));
      shipping = Number((baseRate + extraKg * perKg).toFixed(2));
    }

    const total = Number((subtotal - discount + shipping).toFixed(2));

    if (data.payment_method === 'cod') {
      if (!codEnabled) {
        return new Response(JSON.stringify({ error: 'Cash on Delivery is currently disabled.' }), {
          status: 400,
          headers: { ...cors, 'Content-Type': 'application/json' },
        });
      }
      if (total > codLimit) {
        return new Response(
          JSON.stringify({ error: `Cash on Delivery is available only up to Rs ${codLimit}.` }),
          { status: 400, headers: { ...cors, 'Content-Type': 'application/json' } }
        );
      }
      if (matchedRule && matchedRule.cod_serviceable === false) {
        return new Response(
          JSON.stringify({ error: 'COD is not serviceable for this pincode.' }),
          { status: 400, headers: { ...cors, 'Content-Type': 'application/json' } }
        );
      }
    }

    const orderNo = `SL-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;

    const { data: orderId, error: atomicErr } = await admin.rpc('create_order_atomic', {
      p_order_no: orderNo,
      p_user_id: userId,
      p_order_type: 'retail',
      p_guest_name: data.customer.full_name,
      p_guest_email: data.customer.email,
      p_guest_phone: data.customer.phone,
      p_address_snapshot: data.customer,
      p_subtotal: subtotal,
      p_discount: discount,
      p_shipping: shipping,
      p_gst: Number(gstComponent.toFixed(2)),
      p_total: total,
      p_coupon_code: appliedCoupon,
      p_payment_method: data.payment_method,
      p_payment_status: 'pending',
      p_notes: data.notes ?? null,
      p_quote_id: null,
      p_items: orderItemsPayload,
      p_decrement_stock: data.payment_method === 'cod',
    });

    if (atomicErr || !orderId) {
      return new Response(
        JSON.stringify({ error: atomicErr?.message || 'Failed to place order.' }),
        { status: 409, headers: { ...cors, 'Content-Type': 'application/json' } }
      );
    }

    if (data.payment_method === 'cod') {
      const invoiceNo = `INV-${orderNo}`;
      await admin.from('invoices').insert({
        order_id: orderId,
        invoice_no: invoiceNo,
        invoice_type: 'tax_invoice',
      });

      const adminEmail = Deno.env.get('ADMIN_NOTIFICATION_EMAIL') || 'Sunleafspices.2026@gmail.com';
      await sendResendEmail({
        to: [data.customer.email, adminEmail],
        subject: `Order Confirmed: ${orderNo} — Sunleaf Spices (COD)`,
        html: `<h2>Thank you for your order, ${data.customer.full_name}!</h2>
               <p>Order <strong>${orderNo}</strong> has been placed via Cash on Delivery for <strong>Rs ${total}</strong>.</p>
               <p>Track anytime at ${Deno.env.get('SITE_URL') || 'https://sunleaffood.com'}/track-order</p>`,
      });

      return new Response(
        JSON.stringify({
          mode: 'cod',
          order_id: orderId,
          order_no: orderNo,
          total,
          subtotal,
          discount,
          shipping,
          gst: Number(gstComponent.toFixed(2)),
        }),
        { status: 200, headers: { ...cors, 'Content-Type': 'application/json' } }
      );
    }

    // Razorpay order creation
    const rzpKeyId = Deno.env.get('RAZORPAY_KEY_ID');
    const rzpKeySecret = Deno.env.get('RAZORPAY_KEY_SECRET');
    if (!rzpKeyId || !rzpKeySecret) {
      return new Response(
        JSON.stringify({ error: 'Razorpay credentials are not configured on the server.' }),
        { status: 500, headers: { ...cors, 'Content-Type': 'application/json' } }
      );
    }

    const rzpRes = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        Authorization: `Basic ${btoa(`${rzpKeyId}:${rzpKeySecret}`)}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: Math.round(total * 100),
        currency: 'INR',
        receipt: orderNo,
        notes: { order_no: orderNo, customer_email: data.customer.email },
      }),
    });

    if (!rzpRes.ok) {
      const errTxt = await rzpRes.text();
      return new Response(
        JSON.stringify({ error: 'Could not initialize Razorpay order', details: errTxt }),
        { status: 502, headers: { ...cors, 'Content-Type': 'application/json' } }
      );
    }

    const rzpOrder = await rzpRes.json();
    await admin.from('payments').insert({
      order_id: orderId,
      provider: 'razorpay',
      razorpay_order_id: rzpOrder.id,
      amount: total,
      currency: 'INR',
      status: 'created',
      raw_payload: rzpOrder,
    });

    return new Response(
      JSON.stringify({
        mode: 'razorpay',
        order_id: orderId,
        order_no: orderNo,
        total,
        subtotal,
        discount,
        shipping,
        gst: Number(gstComponent.toFixed(2)),
        razorpay_order_id: rzpOrder.id,
        razorpay_key_id: rzpKeyId,
        amount_paise: rzpOrder.amount,
      }),
      { status: 200, headers: { ...cors, 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    console.error('create-retail-order error:', err);
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : 'Unexpected server error' }),
      { status: 500, headers: { ...cors, 'Content-Type': 'application/json' } }
    );
  }
});
