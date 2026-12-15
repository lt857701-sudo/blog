import fs from 'node:fs';
import path from 'node:path';
import { buildLegacyRoutes } from './lib/legado.mjs';

const ROOT = process.cwd();
const VERCEL_PATH = path.join(ROOT, 'vercel.json');
const CHECK_ONLY = process.argv.includes('--check');

function formatSection(name, items, trailingComma) {
  if (!items.length) return `  ${JSON.stringify(name)}: []${trailingComma ? ',' : ''}`;
  const rows = items.map(
    (item, i) => `    ${JSON.stringify(item)}${i < items.length - 1 ? ',' : ''}`
  );
  return [`  ${JSON.stringify(name)}: [`, ...rows, `  ]${trailingComma ? ',' : ''}`].join('\n');
}

function formatHeaders(headers) {
  if (!headers.length) return '  "headers": [],';
  const entries = headers.map((entry, i) => {
    const headerRows = entry.headers.map(
      (h, j) =>
        `        { "key": ${JSON.stringify(h.key)}, "value": ${JSON.stringify(h.value)} }${
          j < entry.headers.length - 1 ? ',' : ''
        }`
    );
    return [
      '    {',
      `      "source": ${JSON.stringify(entry.source)},`,
      '      "headers": [',
      ...headerRows,
      '      ]',
      `    }${i < headers.length - 1 ? ',' : ''}`,
    ].join('\n');
  });
  return ['  "headers": [', ...entries, '  ],'].join('\n');
}

function formatConfig(config) {
  const baseKeys = ['$schema', 'framework', 'buildCommand', 'outputDirectory', 'trailingSlash'];
  const extras = Object.keys(config).filter(
    (k) => !baseKeys.includes(k) && !['headers', 'redirects', 'rewrites'].includes(k)
  );

  const parts = [
    '  "$schema": ' + JSON.stringify(config.$schema || 'https://openapi.vercel.sh/vercel.json') + ',',
    '  "framework": ' + JSON.stringify(config.framework || 'astro') + ',',
    '  "buildCommand": ' + JSON.stringify(config.buildCommand || 'npm run build') + ',',
    '  "outputDirectory": ' + JSON.stringify(config.outputDirectory || 'dist') + ',',
    '  "trailingSlash": ' + JSON.stringify(config.trailingSlash ?? true) + ',',
  ];

  for (const key of extras) {
    parts.push(`  ${JSON.stringify(key)}: ${JSON.stringify(config[key])},`);
  }

  parts.push(formatHeaders(config.headers || []));
  parts.push(formatSection('redirects', config.redirects || [], true));
  parts.push(formatSection('rewrites', config.rewrites || [], false));

  return `{\n${parts.join('\n')}\n}\n`;
}

function main() {
  const vercel = JSON.parse(fs.readFileSync(VERCEL_PATH, 'utf8'));
  let routes;
  try {
    routes = buildLegacyRoutes();
  } catch (err) {
    console.error(`[sync-redirects] ${err.message}`);
    process.exit(1);
  }

  const next = {
    ...vercel,
    $schema: vercel.$schema || 'https://openapi.vercel.sh/vercel.json',
    headers: vercel.headers || [],
    redirects: routes.redirects,
    rewrites: routes.rewrites,
  };

  const output = formatConfig(next);
  const current = fs.existsSync(VERCEL_PATH) ? fs.readFileSync(VERCEL_PATH, 'utf8') : '';
  const resumo = `${routes.redirects.length} redirects, ${routes.rewrites.length} rewrites`;

  if (CHECK_ONLY) {
    if (current.replace(/\r\n/g, '\n') !== output) {
      console.error(
        '[sync-redirects] vercel.json está desatualizado. Rode "npm run sync:redirects" e commite o arquivo.'
      );
      process.exit(1);
    }
    console.log(`[sync-redirects] vercel.json em sincronia (${resumo}).`);
    return;
  }

  if (current !== output) {
    fs.writeFileSync(VERCEL_PATH, output, 'utf8');
    console.log(`[sync-redirects] vercel.json atualizado (${resumo}).`);
  } else {
    console.log(`[sync-redirects] vercel.json já está atualizado (${resumo}).`);
  }
}

main();
