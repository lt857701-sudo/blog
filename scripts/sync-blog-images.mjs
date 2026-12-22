import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const BLOG_IMG_DIR = path.join(ROOT, 'public', 'img', 'blog');
const MASTER = { width: 1200, height: 670, quality: 86 };
const VARIANTS = [
  { name: 'capa-320.webp', width: 320, height: 179, quality: 82 },
  { name: 'capa-640.webp', width: 640, height: 357, quality: 82 },
  { name: 'capa-960.webp', width: 960, height: 536, quality: 84 },
];
const SOURCE_NAMES = ['capa.webp', 'capa.jpg', 'capa.jpeg', 'capa.png'];

if (!fs.existsSync(BLOG_IMG_DIR)) {
  console.log('[sync-blog-images] public/img/blog não existe; nada a fazer.');
  process.exit(0);
}

let folders = 0;
let generated = 0;

for (const entry of fs.readdirSync(BLOG_IMG_DIR, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const dir = path.join(BLOG_IMG_DIR, entry.name);
  const sourceName = SOURCE_NAMES.find((name) => fs.existsSync(path.join(dir, name)));
  if (!sourceName) continue;
  folders++;
  const sourcePath = path.join(dir, sourceName);
  const masterPath = path.join(dir, 'capa.webp');

  let sourceForVariants = masterPath;
  const meta = await sharp(sourcePath).metadata();
  if (sourceName !== 'capa.webp' || meta.width !== MASTER.width || meta.height !== MASTER.height) {
    const tmp = `${masterPath}.tmp`;
    await sharp(sourcePath)
      .rotate()
      .resize(MASTER.width, MASTER.height, { fit: 'cover', position: 'center' })
      .webp({ quality: MASTER.quality })
      .toFile(tmp);
    fs.renameSync(tmp, masterPath);
    sourceForVariants = masterPath;
    generated++;
    console.log(`[sync-blog-images] ${entry.name}: capa.webp normalizada para ${MASTER.width}x${MASTER.height}`);
  }

  for (const variant of VARIANTS) {
    const out = path.join(dir, variant.name);
    await sharp(sourceForVariants)
      .resize(variant.width, variant.height, { fit: 'cover', position: 'center' })
      .webp({ quality: variant.quality })
      .toFile(out);
    generated++;
  }
}

console.log(`[sync-blog-images] ${folders} pasta(s) de blog processada(s), ${generated} arquivo(s) gerado(s).`);
