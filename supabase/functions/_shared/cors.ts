export function getCorsHeaders(req: Request): Record<string, string> {
  const allowedOrigin = Deno.env.get('ALLOWED_ORIGIN') || 'https://sunleaffood.com';
  const reqOrigin = req.headers.get('origin') || '';

  const isLocalDev =
    reqOrigin.startsWith('http://localhost:') || reqOrigin.startsWith('http://127.0.0.1:');
  const origin =
    reqOrigin === allowedOrigin ||
    reqOrigin === allowedOrigin.replace('https://', 'https://www.') ||
    isLocalDev
      ? reqOrigin
      : allowedOrigin;

  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
    'Vary': 'Origin',
  };
}
