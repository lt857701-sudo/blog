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

function readFrontmatter(file) {
  const raw = fs.readFileSync(file, 'utf8');
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  return match ? match[1] : '';
}

function frontmatterValue(frontmatter, key) {
  const match = frontmatter.match(new RegExp(`^${key}:\\s*["']?([^\\r\\n"']+)["']?\\s*$`, 'm'));
  return match ? match[1].trim() : '';
}

function toIsoDate(value) {
  if (!value) return undefined;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date.toISOString();
}

function latestIsoDate(dates) {
  const timestamps = dates
    .filter(Boolean)
    .map((value) => new Date(value).getTime())
    .filter((value) => !Number.isNaN(value));
  if (timestamps.length === 0) return undefined;
  return new Date(Math.max(...timestamps)).toISOString();
}

function buildLastmodMap() {
  const map = new Map();
  const root = process.cwd();

  const blogDir = path.join(root, 'src', 'content', 'blog');
  const blogEntries = [];
  const updateDates = [];
  const categoryDates = new Map();
  if (fs.existsSync(blogDir)) {
    for (const file of fs.readdirSync(blogDir).filter((name) => name.endsWith('.md')).sort()) {
      if (/\nrascunho:\s*true\b/.test(fs.readFileSync(path.join(blogDir, file), 'utf8'))) continue;
      const frontmatter = readFrontmatter(path.join(blogDir, file));
      const slug = file.replace(/\.md$/, '');
      const published = toIsoDate(frontmatterValue(frontmatter, 'dataPublicacao'));
      const updated = toIsoDate(frontmatterValue(frontmatter, 'dataAtualizacao'));
      const last = latestIsoDate([published, updated]);
      if (last) {
        map.set(`/blog/${slug}/`, last);
        blogEntries.push({ published: published ?? last, last });
        if (frontmatterValue(frontmatter, 'editoria') === 'atualizacoes') updateDates.push(last);
      }
      const category = frontmatterValue(frontmatter, 'categoria');
      if (category && last) {
        categoryDates.set(category, latestIsoDate([categoryDates.get(category), last]));
      }
    }
  }
  for (const [category, date] of categoryDates) map.set(`/blog/${category}/`, date);
  if (updateDates.length > 0) map.set('/atualizacoes/', latestIsoDate(updateDates));
  const orderedBlog = blogEntries.sort((a, b) => new Date(b.published).getTime() - new Date(a.published).getTime());
  map.set('/blog/', latestIsoDate(orderedBlog.map((entry) => entry.last)));
  const blogTotalPages = Math.max(1, Math.ceil(orderedBlog.length / 6));
  for (let page = 2; page <= blogTotalPages; page += 1) {
    const pageEntries = orderedBlog.slice((page - 1) * 6, page * 6);
    map.set(`/blog/pagina/${page}/`, latestIsoDate(pageEntries.map((entry) => entry.last)));
  }

  const offersDir = path.join(root, 'src', 'content', 'ofertas');
  const offerDates = [];
  if (fs.existsSync(offersDir)) {
    for (const file of fs.readdirSync(offersDir).filter((name) => name.endsWith('.md')).sort()) {
      if (/\nrascunho:\s*true\b/.test(fs.readFileSync(path.join(offersDir, file), 'utf8'))) continue;
      const frontmatter = readFrontmatter(path.join(offersDir, file));
      const date = toIsoDate(frontmatterValue(frontmatter, 'atualizadoEm'));
      if (date) {
        map.set(`/ofertas/${file.replace(/\.md$/, '')}/`, date);
        offerDates.push(date);
      }
    }
  }
  if (offerDates.length > 0) map.set('/ofertas/', latestIsoDate(offerDates));

  const pagesDir = path.join(root, 'src', 'content', 'paginas');
  const pageDates = [];
  if (fs.existsSync(pagesDir)) {
    for (const file of fs.readdirSync(pagesDir).filter((name) => name.endsWith('.md')).sort()) {
      const frontmatter = readFrontmatter(path.join(pagesDir, file));
      const date = toIsoDate(frontmatterValue(frontmatter, 'dataAtualizacao'));
      if (date) {
        map.set(`/${file.replace(/\.md$/, '')}/`, date);
        pageDates.push(date);
      }
    }
  }

  const latestAny = latestIsoDate([
    ...orderedBlog.map((entry) => entry.last),
    ...offerDates,
    ...pageDates,
  ]);
  if (latestAny) map.set('/', latestAny);
  return map;
}

const blogCategories = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), 'src', 'data', 'categorias-blog.json'), 'utf8')
).map((c) => c.slug);

const activeBlogCategories = getActiveBlogCategories();
const lastmodByPath = buildLastmodMap();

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
        if (
          pathname === '/busca/' ||
          pathname === '/feed/' ||
          pathname === '/404/' ||
          pathname === '/404.html'
        ) {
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
      serialize: (item) => {
        const pathname = new URL(item.url).pathname;
        const lastmod = lastmodByPath.get(pathname);
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
  ],
  vite: {
    plugins: [devLegadoPlugin()],
  },
});
