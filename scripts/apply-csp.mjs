import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const DIST = path.join(process.cwd(), 'dist');

function listHtml(dir) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...listHtml(full));
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

function buildPolicy(scriptHashes) {
  const directives = [
    ["default-src", ["'self'"]],
    ["base-uri", ["'self'"]],
    ["object-src", ["'none'"]],
    ["form-action", ["'self'"]],
    [
      'script-src',
      [
        "'self'",
        ...scriptHashes,
        'https://www.googletagmanager.com',
        'https://pagead2.googlesyndication.com',
        'https://googleads.g.doubleclick.net',
        'https://ep1.adtrafficquality.google',
        'https://ep2.adtrafficquality.google',
      ],
    ],
    ['style-src', ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com']],
    ['font-src', ["'self'", 'https://fonts.gstatic.com', 'data:']],
    [
      'img-src',
      [
        "'self'",
        'data:',
        'https://*.googleusercontent.com',
        'https://*.gstatic.com',
        'https://*.google.com',
        'https://*.google-analytics.com',
        'https://pagead2.googlesyndication.com',
        'https://*.doubleclick.net',
      ],
    ],
    [
      'connect-src',
      [
        "'self'",
        'https://*.google-analytics.com',
        'https://*.analytics.google.com',
        'https://*.googletagmanager.com',
        'https://pagead2.googlesyndication.com',
        'https://*.doubleclick.net',
        'https://*.adtrafficquality.google',
      ],
    ],
    [
      'frame-src',
      [
        'https://googleads.g.doubleclick.net',
        'https://*.doubleclick.net',
        'https://*.googlesyndication.com',
        'https://www.googletagmanager.com',
        'https://*.google.com',
      ],
    ],
    ['manifest-src', ["'self'"]],
    ['upgrade-insecure-requests', []],
  ];
  return directives
    .map(([name, values]) => (values.length ? `${name} ${values.join(' ')}` : name))
    .join('; ');
}

const htmlFiles = listHtml(DIST);
if (htmlFiles.length === 0) {
  console.error('[apply-csp] nenhum HTML encontrado em dist/. Rode astro build antes.');
  process.exit(1);
}

function extractInlineScripts(html) {
  const scripts = [];
  const lower = html.toLowerCase();
  let pos = 0;
  while (pos < lower.length) {
    const start = lower.indexOf('<script', pos);
    if (start === -1) break;
    const next = lower[start + 7];
    if (next && !/[\s>]/.test(next)) {
      pos = start + 7;
      continue;
    }
    const tagEnd = html.indexOf('>', start + 7);
    if (tagEnd === -1) break;
    const closeStart = lower.indexOf('</script', tagEnd + 1);
    if (closeStart === -1) break;
    const closeEnd = html.indexOf('>', closeStart + 8);
    if (closeEnd === -1) break;
    scripts.push({
      attrs: html.slice(start + 7, tagEnd),
      body: html.slice(tagEnd + 1, closeStart),
    });
    pos = closeEnd + 1;
  }
  return scripts;
}

let updated = 0;
for (const file of htmlFiles) {
  let html = fs.readFileSync(file, 'utf8');
  const hashes = new Set();
  for (const { attrs, body } of extractInlineScripts(html)) {
    if (/\bsrc\s*=/i.test(attrs)) continue;
    if (!body.trim()) continue;
    const hash = crypto.createHash('sha256').update(body, 'utf8').digest('base64');
    hashes.add(`'sha256-${hash}'`);
  }
  const csp = buildPolicy([...hashes]);
  const meta = `<meta http-equiv="Content-Security-Policy" content="${csp}" data-treezy-csp>`;
  html = html.replace(/<meta[^>]*data-treezy-csp[^>]*>\s*/gi, '');
  if (!/<head(\s[^>]*)?>/i.test(html)) {
    console.error('[apply-csp] HTML sem <head>:', file);
    process.exit(1);
  }
  html = html.replace(/<head(\s[^>]*)?>/i, (m) => `${m}\n    ${meta}`);
  fs.writeFileSync(file, html, 'utf8');
  updated += 1;
}

console.log(`[apply-csp] CSP com hashes aplicada em ${updated} página(s).`);
