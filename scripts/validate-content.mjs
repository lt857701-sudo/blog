import fs from 'node:fs';
import path from 'node:path';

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
      if (itemText.includes(':') && !itemText.startsWith('http')) {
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

const blogCategories = new Set(readJson('categorias-blog.json').map((c) => c.slug));
const toolGroups = new Set(readJson('categorias-ferramentas.json').map((g) => g.slug));
const allowedTags = new Set(readJson('tags.json'));
const redirects = readJson('redirects.json');

const collections = [
  'blog',
  'novidades',
  'ferramentas',
  'solucoes',
  'parceiros',
  'campanhas',
  'autores',
  'paginas',
];

const byCollection = {};
for (const col of collections) {
  byCollection[col] = listMarkdownFiles(col);
}

const autorSlugs = new Set(byCollection.autores.map((a) => a.slug));
const parceiroSlugs = new Set(byCollection.parceiros.map((p) => p.slug));
const ferramentaSlugs = new Set(byCollection.ferramentas.map((f) => f.slug));
const solucaoSlugs = new Set(byCollection.solucoes.map((s) => s.slug));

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
  if (item.data.ferramentaRelacionada && !ferramentaSlugs.has(item.data.ferramentaRelacionada)) {
    errors.push(`${ctx}: ferramentaRelacionada "${item.data.ferramentaRelacionada}" não existe.`);
  }
  if (item.data.solucaoRelacionada && !solucaoSlugs.has(item.data.solucaoRelacionada)) {
    errors.push(`${ctx}: solucaoRelacionada "${item.data.solucaoRelacionada}" não existe.`);
  }
  if (item.data.patrocinado === true && !item.data.patrocinador) {
    errors.push(`${ctx}: conteúdo marcado como patrocinado exige o campo "patrocinador".`);
  }
  if (item.data.patrocinador && parceiroSlugs.has(item.data.patrocinador) === false) {
    // patrocinador pode ser nome comercial ou slug; se parecer slug kebab e nao existir, avisa
    if (KEBAB_RE.test(String(item.data.patrocinador))) {
      warnings.push(`${ctx}: patrocinador "${item.data.patrocinador}" não corresponde a nenhum slug em parceiros.`);
    }
  }
  if (!item.data.imagemAlt) {
    errors.push(`${ctx}: imagemAlt é obrigatório.`);
  }
  assertImageExists(item.data.imagem, ctx);
}

// 3. Validar novidades
for (const item of byCollection.novidades) {
  const ctx = `src/content/novidades/${item.file}`;
  if (!blogCategories.has(item.data.categoria)) {
    errors.push(`${ctx}: categoria inválida "${item.data.categoria}".`);
  }
  if (!autorSlugs.has(item.data.autor)) {
    errors.push(`${ctx}: autor "${item.data.autor}" não existe em src/content/autores/.`);
  }
  if (!item.data.fonteNome || !item.data.fonteUrl) {
    errors.push(`${ctx}: novidade exige "fonteNome" e "fonteUrl".`);
  }
  if (item.data.patrocinado === true && !item.data.patrocinador) {
    errors.push(`${ctx}: novidade patrocinada exige o campo "patrocinador".`);
  }
  if (!item.data.imagemAlt) {
    errors.push(`${ctx}: imagemAlt é obrigatório.`);
  }
  assertImageExists(item.data.imagem, ctx);
}

// 4. Validar ferramentas
for (const item of byCollection.ferramentas) {
  const ctx = `src/content/ferramentas/${item.file}`;
  if (!toolGroups.has(item.data.grupo)) {
    errors.push(`${ctx}: grupo inválido "${item.data.grupo}".`);
  }
  if (Array.isArray(item.data.relacionadas)) {
    for (const rel of item.data.relacionadas) {
      if (!ferramentaSlugs.has(rel)) {
        errors.push(`${ctx}: ferramenta relacionada "${rel}" não existe em src/content/ferramentas/.`);
      }
    }
  }
}

// 5. Validar parceiros
for (const item of byCollection.parceiros) {
  const ctx = `src/content/parceiros/${item.file}`;
  if (item.data.rascunho !== true && item.data.autorizado !== true) {
    errors.push(`${ctx}: parceiro público exige "autorizado: true".`);
  }
  if (!item.data.logoAlt) {
    errors.push(`${ctx}: logoAlt é obrigatório.`);
  }
  assertImageExists(item.data.logo, ctx);
}

// 6. Validar campanhas
for (const item of byCollection.campanhas) {
  const ctx = `src/content/campanhas/${item.file}`;
  if (!item.data.anunciante) {
    errors.push(`${ctx}: campanha exige "anunciante".`);
  }
  if (!item.data.imagemAlt) {
    errors.push(`${ctx}: imagemAlt é obrigatório.`);
  }
  assertImageExists(item.data.imagem, ctx);
}

// 7. Validar autores
for (const item of byCollection.autores) {
  const ctx = `src/content/autores/${item.file}`;
  if (item.data.avatar) {
    if (!item.data.avatarAlt) {
      errors.push(`${ctx}: avatar exige avatarAlt.`);
    }
    assertImageExists(item.data.avatar, ctx);
  }
}

// 8. Validar redirects.json (sem loops ou destino vazio)
if (Array.isArray(redirects)) {
  const origins = new Set();
  for (const r of redirects) {
    if (!r.source || !r.destination) {
      errors.push('src/data/redirects.json: cada regra exige "source" e "destination".');
    } else if (r.source === r.destination) {
      errors.push(`src/data/redirects.json: loop detectado em "${r.source}".`);
    }
    if (origins.has(r.source)) {
      errors.push(`src/data/redirects.json: origem duplicada "${r.source}".`);
    }
    origins.add(r.source);
  }
}

// 9. Avisos sobre links internos quebrados em Markdown
const knownRoutes = new Set([
  '/',
  '/blog/',
  '/ferramentas/',
  '/solucoes/',
  '/novidades/',
  '/empresas-parceiras/',
  '/anuncie/',
  '/sobre/',
  '/contato/',
  '/autores/',
  '/politica-editorial/',
  '/privacidade/',
  '/termos-de-uso/',
  '/politica-de-cookies/',
  '/busca/',
]);

for (const c of blogCategories) knownRoutes.add(`/blog/${c}/`);
for (const g of toolGroups) knownRoutes.add(`/ferramentas/${g}/`);
for (const item of byCollection.blog) knownRoutes.add(`/blog/${item.slug}/`);
for (const item of byCollection.novidades) knownRoutes.add(`/novidades/${item.slug}/`);
for (const item of byCollection.ferramentas) knownRoutes.add(`/ferramentas/${item.slug}/`);
for (const item of byCollection.solucoes) knownRoutes.add(`/solucoes/${item.slug}/`);
for (const item of byCollection.parceiros) knownRoutes.add(`/empresas-parceiras/${item.slug}/`);
for (const item of byCollection.autores) knownRoutes.add(`/autores/${item.slug}/`);

const internalLinkRe = /\]\((\/[^)\s#?]+)\)/g;
for (const col of collections) {
  for (const item of byCollection[col]) {
    let m;
    while ((m = internalLinkRe.exec(item.body)) !== null) {
      const target = m[1].endsWith('/') ? m[1] : `${m[1]}/`;
      if (!knownRoutes.has(target) && !target.startsWith('/img/')) {
        warnings.push(`src/content/${col}/${item.file}: link interno "${m[1]}" não corresponde a nenhuma rota conhecida.`);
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
