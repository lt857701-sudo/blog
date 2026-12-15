export default function handler(req, res) {
  if (req.method && req.method !== 'GET' && req.method !== 'HEAD') {
    res.statusCode = 405;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store');
    res.end(JSON.stringify({ erro: 'Método não permitido.' }));
    return;
  }

  const forwarded = req.headers?.['x-forwarded-for'];
  const vercelIp = req.headers?.['x-vercel-forwarded-for'];
  const realIp = req.headers?.['x-real-ip'];

  let raw = '';
  if (typeof forwarded === 'string' && forwarded.trim()) {
    raw = forwarded.split(',')[0].trim();
  } else if (typeof vercelIp === 'string' && vercelIp.trim()) {
    raw = vercelIp.split(',')[0].trim();
  } else if (typeof realIp === 'string' && realIp.trim()) {
    raw = realIp.trim();
  } else if (req.socket?.remoteAddress) {
    raw = String(req.socket.remoteAddress);
  }

  const cleanIp = raw.replace(/^::ffff:/i, '') || 'Não identificado';
  const protocolo = cleanIp.includes(':') ? 'IPv6' : cleanIp === 'Não identificado' ? 'Indefinido' : 'IPv4';

  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.end(
    JSON.stringify({
      ip: cleanIp,
      protocolo,
      origem: 'cabecalho-requisicao',
    })
  );
}
