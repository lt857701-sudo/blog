import fs from 'node:fs';
import path from 'node:path';
import { buildLegacyRoutes, loadLegacyData, patternMatches } from './lib/legado.mjs';

const ROOT = process.cwd();
const CONTENT_DIR = path.join(ROOT, 'src', 'content');
const DATA_DIR = path.join(ROOT, 'src', 'data');
const PUBLIC_DIR = path.join(ROOT, 'public');

const KEBAB_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const RESERVED_BLOG_SLUGS = new Set(['pagina']);

const errors = [];
const warnings = [];

function readJson(relPath) {
  const full = path.join(DATA_DIR, relPath);
  return JSON.parse(fs.readFileSync(full, 'utf8'));
}

function parseScalar(val) {
  const s = val.trim();
  if (s === 'true') return true;
  if (s === 'false') return false;
  if (/^-?\d+(\.\d+)?$/.test(s)) return Number(s);
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
    return s.slice(1, -1);
  }
  if (s.startsWith('[') && s.endsWith(']')) {
    const inner = s.slice(1, -1).trim();
    if (!inner) return [];
    return inner.split(',').map((item) => parseScalar(item));
  }
  return s;
}

function parseFrontmatter(raw, fileLabel) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) {
    errors.push(`${fileLabel}: Frontmatter YAML ausente ou malformado.`);
    return { data: {}, body: raw };
  }

  const lines = match[1].split(/\r?\n/);
  const data = {};
  let currentKey = null;

  for (const line of lines) {
    if (!line.trim() || line.trim().startsWith('#')) continue;

    if (/^\s+-\s+/.test(line) && currentKey) {
      if (!Array.isArray(data[currentKey])) data[currentKey] = [];
      const itemText = line.replace(/^\s+-\s+/, '').trim();
      if (/^["']/.test(itemText) || itemText.startsWith('http')) {
        data[currentKey].push(parseScalar(itemText));
      } else if (itemText.includes(':')) {
        const idx = itemText.indexOf(':');
        const obj = {};
        obj[itemText.slice(0, idx).trim()] = parseScalar(itemText.slice(idx + 1));
        data[currentKey].push(obj);
      } else {
        data[currentKey].push(parseScalar(itemText));
      }
      continue;
    }

    if (/^\s{4,}[a-zA-Z0-9_-]+:/.test(line) && currentKey && Array.isArray(data[currentKey])) {
      const last = data[currentKey][data[currentKey].length - 1];
      if (last && typeof last === 'object') {
        const trimmed = line.trim();
        const idx = trimmed.indexOf(':');
        last[trimmed.slice(0, idx).trim()] = parseScalar(trimmed.slice(idx + 1));
      }
      continue;
    }

    const kv = line.match(/^([a-zA-Z0-9_-]+):(.*)$/);
    if (kv) {
      currentKey = kv[1];
      const rest = kv[2].trim();
      if (rest === '') {
        data[currentKey] = [];
      } else {
        data[currentKey] = parseScalar(rest);
      }
    }
  }

  return { data, body: match[2] };
}

function listMarkdownFiles(collection) {
  const dir = path.join(CONTENT_DIR, collection);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md') && !f.startsWith('_'))
    .sort()
    .map((file) => {
      const slug = file.replace(/\.md$/, '');
      const fullPath = path.join(dir, file);
      const raw = fs.readFileSync(fullPath, 'utf8');
      const { data, body } = parseFrontmatter(raw, `src/content/${collection}/${file}`);
      return { collection, file, slug, fullPath, data, body };
    });
}

function assertImageExists(imgPath, contextLabel) {
  if (!imgPath || typeof imgPath !== 'string') return;
  if (!imgPath.startsWith('/img/')) {
    errors.push(`${contextLabel}: imagem "${imgPath}" deve começar com "/img/".`);
    return;
  }
  const resolved = path.join(PUBLIC_DIR, imgPath.replace(/^\//, ''));
  if (!fs.existsSync(resolved)) {
    errors.push(`${contextLabel}: imagem referenciada não encontrada em public${imgPath}.`);
  }
}

function assertBlogImageVariants(imgPath, contextLabel) {
  if (!imgPath || typeof imgPath !== 'string' || !/\.webp$/i.test(imgPath)) return;
  const base = imgPath.replace(/\.webp$/i, '');
  for (const suffix of ['-320', '-640', '-960']) {
    const variant = `${base}${suffix}.webp`;
    const resolved = path.join(PUBLIC_DIR, variant.replace(/^\//, ''));
    if (!fs.existsSync(resolved)) {
      errors.push(
        `${contextLabel}: variante responsiva ausente "public${variant}". Rode "npm run sync:images" (o prebuild já gera automaticamente).`
      );
    }
  }
}

const blogCategories = new Set(readJson('categorias-blog.json').map((c) => c.slug));
const allowedTags = new Set(readJson('tags.json'));
const redirects = readJson('redirects.json');

const collections = ['blog', 'autores', 'paginas', 'servicos', 'patrocinadores', 'ofertas'];

const byCollection = {};
for (const col of collections) {
  byCollection[col] = listMarkdownFiles(col);
}

const autorSlugs = new Set(byCollection.autores.map((a) => a.slug));
const servicoSlugs = new Set(byCollection.servicos.map((s) => s.slug));
const blogSlugs = new Set(byCollection.blog.map((b) => b.slug));

// 1. Verificar nomes de arquivo em kebab-case e slugs unicos por colecao
for (const col of collections) {
  const seen = new Set();
  for (const item of byCollection[col]) {
    if (!KEBAB_RE.test(item.slug)) {
      errors.push(`src/content/${col}/${item.file}: nome do arquivo deve ser kebab-case sem acentos nem espaços.`);
    }
    if (seen.has(item.slug)) {
      errors.push(`src/content/${col}/${item.file}: slug duplicado "${item.slug}".`);
    }
    seen.add(item.slug);
  }
}

// 2. Validar blog
for (const item of byCollection.blog) {
  const ctx = `src/content/blog/${item.file}`;
  if (blogCategories.has(item.slug)) {
    errors.push(`${ctx}: slug do artigo colide com categoria do blog "${item.slug}".`);
  }
  if (RESERVED_BLOG_SLUGS.has(item.slug)) {
    errors.push(`${ctx}: slug reservado "${item.slug}" não pode ser usado em artigos.`);
  }
  if (!blogCategories.has(item.data.categoria)) {
    errors.push(`${ctx}: categoria inválida "${item.data.categoria}".`);
  }
  if (!autorSlugs.has(item.data.autor)) {
    errors.push(`${ctx}: autor "${item.data.autor}" não existe em src/content/autores/.`);
  }
  if (Array.isArray(item.data.tags)) {
    for (const tag of item.data.tags) {
      if (!allowedTags.has(tag)) {
        errors.push(`${ctx}: tag "${tag}" não está cadastrada em src/data/tags.json.`);
      }
    }
  }
  if (item.data.patrocinado === true && !item.data.patrocinador) {
    errors.push(`${ctx}: conteúdo marcado como patrocinado exige o campo "patrocinador".`);
  }
  if (item.data.editoria === 'atualizacoes') {
    if (item.data.tipo !== 'atualizacao') {
      errors.push(`${ctx}: artigos da editoria "atualizacoes" devem usar tipo "atualizacao".`);
    }
    if (!Array.isArray(item.data.fontes) || item.data.fontes.length === 0) {
      errors.push(`${ctx}: atualização da editoria "atualizacoes" exige ao menos uma fonte oficial em "fontes".`);
    }
  } else if (item.data.tipo === 'atualizacao') {
    errors.push(`${ctx}: tipo "atualizacao" exige editoria "atualizacoes".`);
  }
  if (item.data.servicoRelacionado && !servicoSlugs.has(item.data.servicoRelacionado)) {
    errors.push(`${ctx}: servicoRelacionado "${item.data.servicoRelacionado}" não existe em src/content/servicos/.`);
  }
  if (!item.data.imagemAlt) {
    errors.push(`${ctx}: imagemAlt é obrigatório.`);
  }
  assertImageExists(item.data.imagem, ctx);
  assertBlogImageVariants(item.data.imagem, ctx);
}

// 3. Validar autores
for (const item of byCollection.autores) {
  const ctx = `src/content/autores/${item.file}`;
  if (item.data.avatar) {
    if (!item.data.avatarAlt) {
      errors.push(`${ctx}: avatar exige avatarAlt.`);
    }
    assertImageExists(item.data.avatar, ctx);
  }
}

// 3.2. Validar servicos
for (const item of byCollection.servicos) {
  const ctx = `src/content/servicos/${item.file}`;
  if (!item.data.ordem) {
    errors.push(`${ctx}: campo "ordem" é obrigatório.`);
  }
  if (!Array.isArray(item.data.escopo) || item.data.escopo.length === 0) {
    errors.push(`${ctx}: "escopo" deve ser uma lista com pelo menos um item.`);
  }
  if (!Array.isArray(item.data.etapas) || item.data.etapas.length === 0) {
    errors.push(`${ctx}: "etapas" deve ser uma lista com pelo menos uma etapa.`);
  }
  if (item.data.imagem) {
    if (!item.data.imagemAlt) {
      errors.push(`${ctx}: imagemAlt é obrigatório quando há imagem.`);
    }
    assertImageExists(item.data.imagem, ctx);
  } else if (item.data.imagemAlt) {
    errors.push(`${ctx}: imagemAlt exige o campo "imagem".`);
  }
  if (Array.isArray(item.data.artigosRelacionados)) {
    for (const slug of item.data.artigosRelacionados) {
      if (!blogSlugs.has(slug)) {
        errors.push(`${ctx}: artigo relacionado "${slug}" não existe em src/content/blog/.`);
      }
    }
  }
}

// 3.3. Validar patrocinadores
for (const item of byCollection.patrocinadores) {
  const ctx = `src/content/patrocinadores/${item.file}`;
  if (!item.data.nome) {
    errors.push(`${ctx}: campo "nome" é obrigatório.`);
  }
  if (!item.data.imagemAlt) {
    errors.push(`${ctx}: imagemAlt é obrigatório.`);
  }
  assertImageExists(item.data.imagem, ctx);
  if (!Array.isArray(item.data.links) || item.data.links.length === 0) {
    errors.push(`${ctx}: "links" deve trazer ao menos um canal oficial (WhatsApp, redes sociais ou site).`);
  } else {
    for (const link of item.data.links) {
      if (!link || typeof link !== 'object' || !link.label || !link.url) {
        errors.push(`${ctx}: cada item de "links" exige "label" e "url".`);
        continue;
      }
      if (!/^https?:\/\//.test(String(link.url))) {
        errors.push(`${ctx}: link "${link.label}" deve usar URL absoluta (https://).`);
      }
    }
  }
}

// 3.4. Validar ofertas selecionadas com links de afiliado
for (const item of byCollection.ofertas) {
  const ctx = `src/content/ofertas/${item.file}`;
  for (const field of ['titulo', 'resumo', 'categoria', 'link']) {
    if (!item.data[field]) {
      errors.push(`${ctx}: campo "${field}" é obrigatório.`);
    }
  }
  const totalNotasEditoriais =
    (Array.isArray(item.data.pontosFortes) ? item.data.pontosFortes.length : 0) +
    (Array.isArray(item.data.pontosDeAtencao) ? item.data.pontosDeAtencao.length : 0);
  if (totalNotasEditoriais < 2) {
    errors.push(
      `${ctx}: ofertas precisam de pelo menos dois itens somando pontosFortes e pontosDeAtencao para o Review do Product.`
    );
  }
  if (!item.data.descricaoSeo) {
    errors.push(`${ctx}: campo "descricaoSeo" é obrigatório.`);
  } else {
    const len = String(item.data.descricaoSeo).length;
    if (len < 70 || len > 160) {
      errors.push(`${ctx}: "descricaoSeo" deve ter entre 70 e 160 caracteres (atual: ${len}).`);
    }
  }
  const temCamposImagem =
    item.data.imagem ||
    item.data.imagemAlt ||
    item.data.imagemLargura ||
    item.data.imagemAltura;
  if (temCamposImagem) {
    if (!item.data.imagem) {
      errors.push(`${ctx}: campo "imagem" é obrigatório quando há dados de imagem.`);
    }
    if (!item.data.imagemAlt) {
      errors.push(`${ctx}: campo "imagemAlt" é obrigatório quando há imagem.`);
    }
    if (!item.data.imagemLargura || !item.data.imagemAltura) {
      errors.push(`${ctx}: informe "imagemLargura" e "imagemAltura" quando houver imagem.`);
    }
    assertImageExists(item.data.imagem, ctx);
  }
  if (item.data.link) {
    let linkUrl;
    try {
      linkUrl = new URL(String(item.data.link));
    } catch {
      errors.push(`${ctx}: campo "link" não é uma URL válida.`);
      continue;
    }
    if (linkUrl.protocol !== 'https:') {
      errors.push(`${ctx}: campo "link" deve usar https://.`);
    }
    const host = linkUrl.hostname.toLowerCase().replace(/^www\./, '');
    if (!['amazon.com.br', 'amzn.to'].includes(host)) {
      errors.push(
        `${ctx}: campo "link" deve apontar para a Amazon Brasil (amazon.com.br) ou amzn.to — recebido "${linkUrl.hostname}".`
      );
    } else if (host === 'amazon.com.br' && !linkUrl.searchParams.get('tag')) {
      errors.push(`${ctx}: link da Amazon sem parâmetro "tag" de associado; a comissão não seria atribuída.`);
    }
  }
}

// 3.5. Avisos de tamanho de title/description (SEO on-page)
for (const col of ['blog', 'paginas', 'servicos', 'patrocinadores', 'ofertas']) {
  for (const item of byCollection[col]) {
    const ctx = `src/content/${col}/${item.file}`;
    if (item.data.seoTitle && String(item.data.seoTitle).length > 65) {
      warnings.push(`${ctx}: seoTitle com ${String(item.data.seoTitle).length} caracteres (recomendado até 65).`);
    }
    if (typeof item.data.resumo === 'string' && item.data.resumo.length > 160) {
      warnings.push(`${ctx}: resumo com ${item.data.resumo.length} caracteres (recomendado até 160).`);
    }
  }
}
for (const cat of readJson('categorias-blog.json')) {
  if (cat.seoTitle && cat.seoTitle.length > 65) {
    warnings.push(`src/data/categorias-blog.json (${cat.slug}): seoTitle com ${cat.seoTitle.length} caracteres (recomendado até 65).`);
  }
  if (cat.descricao && cat.descricao.length > 160) {
    warnings.push(`src/data/categorias-blog.json (${cat.slug}): descricao com ${cat.descricao.length} caracteres (recomendado até 160).`);
  }
}

// 4. Rotas conhecidas do blog (usadas para validar redirects e links internos)
const knownRoutes = new Set([
  '/',
  '/blog/',
  '/atualizacoes/',
  '/servicos/',
  '/sobre/',
  '/contato/',
  '/autores/',
  '/patrocinados/',
  '/ofertas/',
  '/feed/',
  '/politica-editorial/',
  '/privacidade/',
  '/termos-de-uso/',
  '/politica-de-cookies/',
  '/busca/',
  '/rss.xml',
]);
for (const c of blogCategories) knownRoutes.add(`/blog/${c}/`);
for (const item of byCollection.blog) knownRoutes.add(`/blog/${item.slug}/`);
for (const item of byCollection.autores) knownRoutes.add(`/autores/${item.slug}/`);
for (const item of byCollection.servicos) knownRoutes.add(`/servicos/${item.slug}/`);
for (const item of byCollection.patrocinadores) knownRoutes.add(`/patrocinados/${item.slug}/`);
for (const item of byCollection.ofertas) knownRoutes.add(`/ofertas/${item.slug}/`);

// 5. Validar redirects, rotas removidas e sincronizacao do vercel.json
const redirectOrigins = new Set();

if (!Array.isArray(redirects)) {
  errors.push('src/data/redirects.json: o arquivo deve conter um array de regras.');
} else {
  for (const r of redirects) {
    if (!r.source || !r.destination) {
      errors.push('src/data/redirects.json: cada regra exige "source" e "destination".');
      continue;
    }
    if (!r.source.startsWith('/') || !r.destination.startsWith('/')) {
      errors.push(`src/data/redirects.json: source e destination devem começar com "/" ("${r.source}").`);
    }
    if (r.source === r.destination) {
      errors.push(`src/data/redirects.json: loop detectado em "${r.source}".`);
    }
    if (r.statusCode !== undefined && ![301, 302, 307, 308].includes(r.statusCode)) {
      errors.push(`src/data/redirects.json: statusCode inválido em "${r.source}" (use 301, 302, 307 ou 308).`);
    }
    if (!knownRoutes.has(r.destination)) {
      errors.push(`src/data/redirects.json: "${r.source}" aponta para destino desconhecido "${r.destination}" (nunca 301 para 404).`);
    }
    if (redirectOrigins.has(r.source)) {
      errors.push(`src/data/redirects.json: origem duplicada "${r.source}".`);
    }
    redirectOrigins.add(r.source);
  }
  for (const r of redirects) {
    if (!r.source || !r.destination) continue;
    if (redirectOrigins.has(r.destination)) {
      errors.push(
        `src/data/redirects.json: "${r.source}" aponta para outra origem de redirect ("${r.destination}") — cadeia não permitida.`
      );
    }
  }
}

const removidos = readJson('removidos.json');
if (!Array.isArray(removidos)) {
  errors.push('src/data/removidos.json: o arquivo deve conter um array de padrões.');
} else {
  const vistos = new Set();
  for (const pattern of removidos) {
    if (typeof pattern !== 'string' || !pattern.startsWith('/')) {
      errors.push(`src/data/removidos.json: padrão inválido ${JSON.stringify(pattern)}.`);
      continue;
    }
    if (vistos.has(pattern)) {
      errors.push(`src/data/removidos.json: padrão duplicado "${pattern}".`);
    }
    vistos.add(pattern);
    for (const origin of redirectOrigins) {
      if (patternMatches(pattern, origin)) {
        errors.push(
          `Conflito: "${origin}" está em redirects.json e também casa com o padrão removido "${pattern}".`
        );
      }
    }
    for (const route of knownRoutes) {
      if (route !== '/' && patternMatches(pattern, route)) {
        errors.push(`Conflito: rota ativa "${route}" casa com o padrão removido "${pattern}".`);
      }
    }
  }
}

try {
  const esperado = buildLegacyRoutes(loadLegacyData());
  const vercel = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'));
  if (JSON.stringify(vercel.redirects || []) !== JSON.stringify(esperado.redirects)) {
    errors.push('vercel.json: "redirects" fora de sincronia com o legado. Rode "npm run sync:redirects".');
  }
  if (JSON.stringify(vercel.rewrites || []) !== JSON.stringify(esperado.rewrites)) {
    errors.push('vercel.json: "rewrites" fora de sincronia com o legado. Rode "npm run sync:redirects".');
  }
} catch (err) {
  errors.push(`Falha ao montar regras do legado: ${err.message}`);
}

// 6. Erros para links internos quebrados em Markdown (inclui âncoras e query strings)
const internalLinkRe = /\]\((\/[^)\s]+)\)/g;
for (const col of collections) {
  for (const item of byCollection[col]) {
    let m;
    internalLinkRe.lastIndex = 0;
    while ((m = internalLinkRe.exec(item.body)) !== null) {
      const rawTarget = m[1];
      const pathOnly = rawTarget.split('#')[0].split('?')[0];
      if (!pathOnly || pathOnly.startsWith('/img/')) continue;
      const target = /\.[a-z0-9]+$/i.test(pathOnly)
        ? pathOnly
        : pathOnly.endsWith('/')
          ? pathOnly
          : `${pathOnly}/`;
      if (!knownRoutes.has(target)) {
        errors.push(`src/content/${col}/${item.file}: link interno "${rawTarget}" não corresponde a nenhuma rota conhecida.`);
      }
    }
  }
}

// 7. Imagens em componentes e paginas Astro exigem alt, width e height explicitos
function listAstroFiles(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...listAstroFiles(full));
    else if (entry.name.endsWith('.astro')) out.push(full);
  }
  return out;
}

for (const file of listAstroFiles(path.join(ROOT, 'src'))) {
  const source = fs.readFileSync(file, 'utf8');
  const rel = path.relative(ROOT, file).replace(/\\/g, '/');
  const imgRe = /<img\b[\s\S]*?>/g;
  let match;
  while ((match = imgRe.exec(source)) !== null) {
    const tag = match[0];
    const line = source.slice(0, match.index).split(/\r?\n/).length;
    for (const attr of ['alt', 'width', 'height']) {
      if (!new RegExp(`\\b${attr}\\s*=`).test(tag)) {
        errors.push(`${rel}:${line}: <img> sem atributo "${attr}" (evita CLS e falta de texto alternativo).`);
      }
    }
  }
}

if (warnings.length > 0) {
  console.warn('\nAvisos de validação de conteúdo:');
  for (const w of warnings) console.warn(`  - ${w}`);
}

if (errors.length > 0) {
  console.error('\nErros encontrados na validação de conteúdo:');
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(
  `Validação concluída com sucesso (${collections.reduce((acc, c) => acc + byCollection[c].length, 0)} arquivos verificados).`
);
