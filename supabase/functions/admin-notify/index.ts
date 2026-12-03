import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.47.10';
import { z } from 'https://esm.sh/zod@3.24.1';
import { getCorsHeaders } from '../_shared/cors.ts';
import { sendResendEmail } from '../_shared/email.ts';

const NotifySchema = z.object({
  type: z.enum(['order_status', 'quote_ready']),
  to: z.string().email(),
  subject: z.string().min(2).max(200),
  html: z.string().min(4).max(10000),
});

Deno.serve(async (req) => {
  const cors = getCorsHeaders(req);
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });

  try {
    const authHeader = req.headers.get('Authorization');
    if (!authHeader?.startsWith('Bearer ')) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 401,
        headers: { ...cors, 'Content-Type': 'application/json' },
      });
    }

    const admin = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    );

    const token = authHeader.replace('Bearer ', '');
    const { data: userRes } = await admin.auth.getUser(token);
    if (!userRes.user) {
      return new Response(JSON.stringify({ error: 'Invalid session' }), {
        status: 401,
        headers: { ...cors, 'Content-Type': 'application/json' },
      });
    }

    const { data: prof } = await admin
      .from('profiles')
      .select('role')
      .eq('id', userRes.user.id)
      .single();

    if (!prof || !['staff', 'manager', 'owner'].includes(prof.role)) {
      return new Response(JSON.stringify({ error: 'Forbidden' }), {
        status: 403,
        headers: { ...cors, 'Content-Type': 'application/json' },
      });
    }

    const body = await req.json();
    const parsed = NotifySchema.safeParse(body);
    if (!parsed.success) {
      return new Response(JSON.stringify({ error: 'Invalid email payload' }), {
        status: 400,
        headers: { ...cors, 'Content-Type': 'application/json' },
      });
    }

    const res = await sendResendEmail({
      to: parsed.data.to,
      subject: parsed.data.subject,
      html: parsed.data.html,
    });

    return new Response(JSON.stringify(res), {
      status: 200,
      headers: { ...cors, 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('admin-notify error:', err);
    return new Response(JSON.stringify({ error: 'Email dispatch failed' }), {
      status: 500,
      headers: { ...cors, 'Content-Type': 'application/json' },
    });
  }
});
