import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import meuIpHandler from './api/meu-ip.js';

function devApiMeuIpPlugin() {
  return {
    name: 'treezy-dev-meu-ip',
    configureServer(server) {
      server.middlewares.use('/api/meu-ip', (req, res) => {
        meuIpHandler(req, res);
      });
    },
  };
}

function getPublishedSlugsAndTaxonomies() {
  const root = process.cwd();
  const readDir = (col) => {
    const dir = path.join(root, 'src', 'content', col);
    if (!fs.existsSync(dir)) return [];
    return fs
      .readdirSync(dir)
      .filter((f) => f.endsWith('.md') && !f.startsWith('_'))
      .map((f) => fs.readFileSync(path.join(dir, f), 'utf8'));
  };

  const isDraft = (raw) => /\nrascunho:\s*true\b/.test(raw);
  const getField = (raw, key) => {
    const m = raw.match(new RegExp(`\\n${key}:\\s*["']?([^\\n"']+)["']?`));
    return m ? m[1].trim() : '';
  };

  const blogRaw = readDir('blog').filter((r) => !isDraft(r));
  const novidadesRaw = readDir('novidades').filter((r) => !isDraft(r));
  const parceirosRaw = readDir('parceiros').filter(
    (r) => !isDraft(r) && /\nautorizado:\s*true\b/.test(r)
  );
  const toolsRaw = readDir('ferramentas').filter(
    (r) => !isDraft(r) && /\nstatus:\s*["']?ativa["']?\b/.test(r)
  );

  return {
    hasNovidades: novidadesRaw.length > 0,
    hasParceiros: parceirosRaw.length > 0,
    activeBlogCategories: new Set(blogRaw.map((r) => getField(r, 'categoria')).filter(Boolean)),
    activeToolGroups: new Set(toolsRaw.map((r) => getField(r, 'grupo')).filter(Boolean)),
  };
}

const blogCategories = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), 'src', 'data', 'categorias-blog.json'), 'utf8')
).map((c) => c.slug);

const toolGroups = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), 'src', 'data', 'categorias-ferramentas.json'), 'utf8')
).map((g) => g.slug);

const seoState = getPublishedSlugsAndTaxonomies();

export default defineConfig({
  site: 'https://treezy.com.br',
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => {
        const pathname = new URL(page).pathname;
        if (pathname === '/busca/' || pathname === '/404/' || pathname === '/404.html') {
          return false;
        }
        if (pathname === '/novidades/' && !seoState.hasNovidades) {
          return false;
        }
        if (pathname === '/empresas-parceiras/' && !seoState.hasParceiros) {
          return false;
        }
        for (const cat of blogCategories) {
          if (pathname === `/blog/${cat}/` && !seoState.activeBlogCategories.has(cat)) {
            return false;
          }
        }
        for (const grp of toolGroups) {
          if (pathname === `/ferramentas/${grp}/` && !seoState.activeToolGroups.has(grp)) {
            return false;
          }
        }
        return true;
      },
    }),
  ],
  vite: {
    plugins: [devApiMeuIpPlugin()],
  },
});
