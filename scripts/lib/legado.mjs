import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DATA_DIR = path.join(ROOT, 'src', 'data');
const DESTINO_REMOVIDO = '/api/gone';

function readJson(name) {
  return JSON.parse(fs.readFileSync(path.join(DATA_DIR, name), 'utf8'));
}

export function loadLegacyData() {
  return {
    redirectsFixos: readJson('redirects.json'),
    removidos: readJson('removidos.json'),
  };
}

/**
 * Monta as regras finais do legado:
 * - redirects 301 fixos (src/data/redirects.json): home antiga, blog antigo e feed
 * - rewrites das rotas removidas para /api/gone (resposta 410)
 */
export function buildLegacyRoutes(data = loadLegacyData()) {
  const redirects = data.redirectsFixos.map((r) => ({
    source: r.source,
    destination: r.destination,
    statusCode: r.statusCode || 301,
  }));
  const rewrites = data.removidos.flatMap((source) => {
    const routes = [{ source, destination: DESTINO_REMOVIDO }];
    if (typeof source === 'string' && source.endsWith('/:path*')) {
      routes.push({ source: `${source}/`, destination: DESTINO_REMOVIDO });
    }
    return routes;
  });

  return { redirects, rewrites };
}

/**
 * Verifica se um caminho casa com um padrão no estilo Vercel:
 * - exato: "/en/login"
 * - curinga final: "/en/directory/:path*" (casa a base e qualquer subcaminho)
 */
export function patternMatches(pattern, pathname) {
  if (pattern.endsWith('/:path*/')) {
    const base = pattern.slice(0, -'/:path*/'.length);
    return pathname === base || pathname === `${base}/` || pathname.startsWith(`${base}/`);
  }
  if (pattern.endsWith('/:path*')) {
    const base = pattern.slice(0, -'/:path*'.length);
    return pathname === base || pathname === `${base}/` || pathname.startsWith(`${base}/`);
  }
  return pathname === pattern;
}

/**
 * Cria a função de consulta usada pelo middleware de desenvolvimento.
 * Retorna { type: 'redirect', statusCode, destination } | { type: 'gone' } | null
 */
export function createLegacyMatcher(routes = buildLegacyRoutes()) {
  return function match(pathname) {
    for (const r of routes.redirects) {
      if (patternMatches(r.source, pathname)) {
        return { type: 'redirect', statusCode: r.statusCode, destination: r.destination };
      }
    }
    for (const w of routes.rewrites) {
      if (patternMatches(w.source, pathname)) {
        return { type: 'gone' };
      }
    }
    return null;
  };
}
