// Optional WhatsApp Business API hook interface (click-to-chat deep links are active by default)
export interface WhatsAppMessagePayload {
  toPhone: string;
  templateName: string;
  variables: string[];
}

export async function sendWhatsAppNotificationIfConfigured(
  payload: WhatsAppMessagePayload
): Promise<{ sent: boolean; reason?: string }> {
  const token = Deno.env.get('WHATSAPP_CLOUD_API_TOKEN');
  const phoneId = Deno.env.get('WHATSAPP_PHONE_NUMBER_ID');
  if (!token || !phoneId) {
    return { sent: false, reason: 'WhatsApp Cloud API credentials not configured' };
  }

  const res = await fetch(`https://graph.facebook.com/v20.0/${phoneId}/messages`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      messaging_product: 'whatsapp',
      to: payload.toPhone.replace(/[^0-9]/g, ''),
      type: 'template',
      template: {
        name: payload.templateName,
        language: { code: 'en' },
        components: [
          {
            type: 'body',
            parameters: payload.variables.map((v) => ({ type: 'text', text: v })),
          },
        ],
      },
    }),
  });

  return { sent: res.ok };
}

export async function sendResendEmail(params: {
  to: string | string[];
  subject: string;
  html: string;
}): Promise<{ sent: boolean; id?: string; error?: string }> {
  const apiKey = Deno.env.get('RESEND_API_KEY');
  const from = Deno.env.get('EMAIL_FROM') || 'Sunleaf Spices <orders@sunleaffood.com>';

  if (!apiKey) {
    console.warn('RESEND_API_KEY not set — skipping email dispatch:', params.subject);
    return { sent: false, error: 'RESEND_API_KEY not configured' };
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: Array.isArray(params.to) ? params.to : [params.to],
      subject: params.subject,
      html: params.html,
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    console.error('Resend API error:', errText);
    return { sent: false, error: errText };
  }

  const json = await res.json();
  return { sent: true, id: json.id };
}
