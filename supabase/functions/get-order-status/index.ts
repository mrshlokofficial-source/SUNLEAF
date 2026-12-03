import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.47.10';
import { z } from 'https://esm.sh/zod@3.24.1';
import { getCorsHeaders } from '../_shared/cors.ts';
import { checkRateLimit } from '../_shared/rateLimit.ts';

const TrackSchema = z.object({
  order_no: z.string().min(4).max(40),
  phone: z.string().min(6).max(20),
});

Deno.serve(async (req) => {
  const cors = getCorsHeaders(req);
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });

  try {
    const ip = req.headers.get('x-forwarded-for') || 'unknown';
    if (!checkRateLimit(`track:${ip}`, 20, 60_000)) {
      return new Response(JSON.stringify({ error: 'Too many requests.' }), {
        status: 429,
        headers: { ...cors, 'Content-Type': 'application/json' },
      });
    }

    const body = await req.json();
    const parsed = TrackSchema.safeParse(body);
    if (!parsed.success) {
      return new Response(JSON.stringify({ error: 'Order number and phone number are required.' }), {
        status: 400,
        headers: { ...cors, 'Content-Type': 'application/json' },
      });
    }

    const admin = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    );

    const normalizedInputPhone = parsed.data.phone.replace(/[^0-9]/g, '').slice(-10);

    const { data: order } = await admin
      .from('orders')
      .select('*, items:order_items(*)')
      .eq('order_no', parsed.data.order_no.trim().toUpperCase())
      .maybeSingle();

    if (!order) {
      return new Response(JSON.stringify({ error: 'Order not found.' }), {
        status: 404,
        headers: { ...cors, 'Content-Type': 'application/json' },
      });
    }

    const orderPhone = String(order.guest_phone || '').replace(/[^0-9]/g, '').slice(-10);
    if (orderPhone !== normalizedInputPhone) {
      return new Response(JSON.stringify({ error: 'Order number and phone number do not match.' }), {
        status: 403,
        headers: { ...cors, 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ order }), {
      status: 200,
      headers: { ...cors, 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('get-order-status error:', err);
    return new Response(JSON.stringify({ error: 'Unable to fetch order status' }), {
      status: 500,
      headers: { ...cors, 'Content-Type': 'application/json' },
    });
  }
});
