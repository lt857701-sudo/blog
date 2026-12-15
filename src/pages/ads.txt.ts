import type { APIRoute } from 'astro';

/**
 * Gera /ads.txt a partir de PUBLIC_ADSENSE_CLIENT (ex.: ca-pub-1234567890123456).
 * Sem um identificador válido, publica apenas um comentário (arquivo inerte).
 * ID do certificado de autoridade: f08c47fec0942fa0 (Google).
 */
export const GET: APIRoute = () => {
  const client = (import.meta.env.PUBLIC_ADSENSE_CLIENT || '').trim();
  const pub = client.replace(/^ca-/, '');
  const body = /^pub-\d{16}$/.test(pub)
    ? `google.com, ${pub}, DIRECT, f08c47fec0942fa0\n`
    : '# ads.txt do Treezy\n# Configure PUBLIC_ADSENSE_CLIENT (formato ca-pub-XXXXXXXXXXXXXXXX) na Vercel e gere novo build.\n';

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
