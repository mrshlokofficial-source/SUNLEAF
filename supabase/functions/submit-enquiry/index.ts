import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.47.10';
import { z } from 'https://esm.sh/zod@3.24.1';
import { getCorsHeaders } from '../_shared/cors.ts';
import { checkRateLimit, verifyTurnstileToken } from '../_shared/rateLimit.ts';
import { sendResendEmail } from '../_shared/email.ts';

const EnquirySchema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email().max(180),
  phone: z.string().min(8).max(20),
  subject: z.string().min(2).max(160),
  message: z.string().min(10).max(3000),
  honeypot: z.string().optional(),
  turnstile_token: z.string().optional().nullable(),
});

Deno.serve(async (req) => {
  const cors = getCorsHeaders(req);
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });

  try {
    const ip = req.headers.get('x-forwarded-for') || 'unknown';
    if (!checkRateLimit(`enquiry:${ip}`, 8, 60_000)) {
      return new Response(JSON.stringify({ error: 'Too many requests. Please try later.' }), {
        status: 429,
        headers: { ...cors, 'Content-Type': 'application/json' },
      });
    }

    const body = await req.json();
    const parsed = EnquirySchema.safeParse(body);
    if (!parsed.success) {
      return new Response(JSON.stringify({ error: 'Invalid enquiry details.' }), {
        status: 400,
        headers: { ...cors, 'Content-Type': 'application/json' },
      });
    }

    const data = parsed.data;
    if (data.honeypot && data.honeypot.trim().length > 0) {
      return new Response(JSON.stringify({ error: 'Rejected' }), {
        status: 400,
        headers: { ...cors, 'Content-Type': 'application/json' },
      });
    }

    if (!(await verifyTurnstileToken(data.turnstile_token))) {
      return new Response(JSON.stringify({ error: 'Verification failed' }), {
        status: 400,
        headers: { ...cors, 'Content-Type': 'application/json' },
      });
    }

    const admin = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    );

    const { error } = await admin.from('enquiries').insert({
      name: data.name,
      email: data.email,
      phone: data.phone,
      subject: data.subject,
      message: data.message,
      status: 'new',
    });

    if (error) throw error;

    const adminEmail = Deno.env.get('ADMIN_NOTIFICATION_EMAIL') || 'Sunleafspices.2026@gmail.com';
    await sendResendEmail({
      to: adminEmail,
      subject: `Website Enquiry: ${data.subject}`,
      html: `<p><strong>From:</strong> ${data.name} (${data.email} / ${data.phone})</p>
             <p><strong>Subject:</strong> ${data.subject}</p>
             <p>${data.message}</p>`,
    });

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { ...cors, 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('submit-enquiry error:', err);
    return new Response(JSON.stringify({ error: 'Could not submit enquiry' }), {
      status: 500,
      headers: { ...cors, 'Content-Type': 'application/json' },
    });
  }
});
