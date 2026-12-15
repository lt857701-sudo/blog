const GONE_HTML = `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>Página removida — Treezy</title>
  <style>
    body { margin: 0; font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; background: #f7f8f6; color: #1c2a24; display: grid; place-items: center; min-height: 100vh; padding: 24px; }
    main { max-width: 520px; background: #fff; border: 1px solid #e3e7e3; border-radius: 16px; padding: 32px; }
    h1 { margin: 0 0 12px; font-size: 1.5rem; }
    p { margin: 0 0 20px; line-height: 1.6; color: #44534c; }
    a { color: #0f6b4f; font-weight: 600; }
  </style>
</head>
<body>
  <main>
    <h1>Esta página foi removida</h1>
    <p>O endereço que você acessou fazia parte de uma versão antiga do site e não está mais disponível.</p>
    <p><a href="/">Ir para a página inicial do Treezy</a></p>
  </main>
</body>
</html>
`;

export default function handler(req, res) {
  res.statusCode = 410;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('X-Robots-Tag', 'noindex');
  res.setHeader('Cache-Control', 'public, max-age=86400');
  res.setHeader('X-Content-Type-Options', 'nosniff');

  if (req.method === 'HEAD') {
    res.end();
    return;
  }

  res.end(GONE_HTML);
}
