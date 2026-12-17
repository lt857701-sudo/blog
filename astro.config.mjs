import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import goneHandler from './api/gone.js';
import { createLegacyMatcher } from './scripts/lib/legado.mjs';

function devLegadoPlugin() {
  return {
    name: 'treezy-dev-legado',
    configureServer(server) {
      let match;
      try {
        match = createLegacyMatcher();
      } catch (err) {
        console.warn(`[dev-legado] ${err.message}`);
        return;
      }

      const middleware = (req, res, next) => {
        if (!req.url || (req.method !== 'GET' && req.method !== 'HEAD')) return next();

        let pathname;
        try {
          pathname = new URL(req.url, 'http://localhost').pathname;
        } catch {
          return next();
        }

        const result = match(pathname);
        if (!result) return next();

        if (result.type === 'redirect') {
          res.statusCode = result.statusCode || 301;
          res.setHeader('Location', result.destination);
          res.end();
          return;
        }

        if (result.type === 'gone') {
          goneHandler(req, res);
          return;
        }

        next();
      };

      // Roda depois que o Astro instala os middlewares internos (inclusive o de
      // trailingSlash) e entra no topo da pilha, para o dev reproduzir a Vercel.
      return () => {
        server.middlewares.stack.unshift({ route: '', handle: middleware });
      };
    },
  };
}

function getActiveBlogCategories() {
  const dir = path.join(process.cwd(), 'src', 'content', 'blog');
  if (!fs.existsSync(dir)) return new Set();
  const ativas = new Set();
  for (const file of fs.readdirSync(dir)) {
    if (!file.endsWith('.md') || file.startsWith('_')) continue;
    const raw = fs.readFileSync(path.join(dir, file), 'utf8');
    if (/\nrascunho:\s*true\b/.test(raw)) continue;
    const m = raw.match(/\ncategoria:\s*["']?([^\n"']+)["']?/);
    if (m) ativas.add(m[1].trim());
  }
  return ativas;
}

function hasPublishedOfertas() {
  const dir = path.join(process.cwd(), 'src', 'content', 'ofertas');
  if (!fs.existsSync(dir)) return false;
  for (const file of fs.readdirSync(dir)) {
    if (!file.endsWith('.md') || file.startsWith('_')) continue;
    const raw = fs.readFileSync(path.join(dir, file), 'utf8');
    if (!/\nrascunho:\s*true\b/.test(raw)) return true;
  }
  return false;
}

const blogCategories = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), 'src', 'data', 'categorias-blog.json'), 'utf8')
).map((c) => c.slug);

const activeBlogCategories = getActiveBlogCategories();

export default defineConfig({
  site: 'https://treezy.com.br',
  output: 'static',
  trailingSlash: 'always',
  build: {
    inlineStylesheets: 'always',
  },
  integrations: [
    sitemap({
      filter: (page) => {
        const pathname = new URL(page).pathname;
        if (pathname === '/busca/' || pathname === '/404/' || pathname === '/404.html') {
          return false;
        }
        if (pathname === '/ofertas/' && !hasPublishedOfertas()) {
          return false;
        }
        for (const cat of blogCategories) {
          if (pathname === `/blog/${cat}/` && !activeBlogCategories.has(cat)) {
            return false;
          }
        }
        return true;
      },
    }),
  ],
  vite: {
    plugins: [devLegadoPlugin()],
  },
});
