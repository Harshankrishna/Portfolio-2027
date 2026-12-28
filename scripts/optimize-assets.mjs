// Compresses images in public/Assets for faster loading.
//   node scripts/optimize-assets.mjs
// - PNG/JPG/JFIF over 100 KB  -> WebP (new file "<name>-<ext>.webp"), original moved to _originals/
// - WebP over 150 KB          -> re-encoded in place if it gets at least 10% smaller (original backed up)
// - SVGs over 200 KB that are just wrapped bitmaps -> WebP (favicon -> 64px PNG)
// - Images wider than 2400px are scaled down (still sharp on retina screens)
// Old -> new paths are recorded in data/asset-map.json; the app rewrites old paths automatically.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

sharp.cache(false); // don't keep files open (Windows locks them otherwise)

const root = process.cwd();
const assets = path.join(root, 'public', 'Assets');
const backup = path.join(root, '_originals');
const MAX_W = 2400;
const mapFile = path.join(root, 'data', 'asset-map.json');
const map = fs.existsSync(mapFile) ? JSON.parse(fs.readFileSync(mapFile, 'utf8')) : {};

const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
  const p = path.join(dir, d.name);
  return d.isDirectory() ? walk(p) : [p];
});
const urlOf = (abs) => '/' + path.relative(path.join(root, 'public'), abs).split(path.sep).join('/');
const kb = (n) => `${(n / 1024).toFixed(0)} KB`;
const moveToBackup = (abs) => {
  const dest = path.join(backup, path.relative(path.join(root, 'public'), abs));
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.renameSync(abs, dest);
};

let before = 0, after = 0;
for (const file of walk(assets)) {
  const ext = path.extname(file).toLowerCase();
  const size = fs.statSync(file).size;
  const base = file.slice(0, -ext.length);

  try {
    if (['.png', '.jpg', '.jpeg', '.jfif'].includes(ext) && size > 100 * 1024) {
      const out = `${base}-${ext.slice(1)}.webp`;
      const buf = await sharp(file).rotate().resize({ width: MAX_W, withoutEnlargement: true })
        .webp({ quality: ext === '.png' ? 85 : 80, effort: 6, smartSubsample: true }).toBuffer();
      if (buf.length < size * 0.9) {
        fs.writeFileSync(out, buf);
        moveToBackup(file);
        map[urlOf(file)] = urlOf(out);
        before += size; after += buf.length;
        console.log(`${kb(size).padStart(8)} -> ${kb(buf.length).padStart(7)}  ${urlOf(out)}`);
      }
    } else if (ext === '.webp' && size > 150 * 1024 && !fs.existsSync(path.join(backup, path.relative(path.join(root, 'public'), file)))) {
      const buf = await sharp(fs.readFileSync(file)).resize({ width: MAX_W, withoutEnlargement: true })
        .webp({ quality: 80, effort: 6, smartSubsample: true }).toBuffer();
      if (buf.length < size * 0.9) {
        const tmp = file + '.tmp';
        fs.writeFileSync(tmp, buf);
        moveToBackup(file);
        fs.renameSync(tmp, file);
        before += size; after += buf.length;
        console.log(`${kb(size).padStart(8)} -> ${kb(buf.length).padStart(7)}  ${urlOf(file)} (in place)`);
      }
    } else if (ext === '.svg' && size > 200 * 1024) {
      const isFavicon = path.basename(file).toLowerCase() === 'favicon.svg';
      const out = isFavicon ? `${base}.png` : `${base}-svg.webp`;
      const img = sharp(file, { density: isFavicon ? 300 : 144 });
      const buf = isFavicon
        ? await img.resize(64, 64).png({ compressionLevel: 9 }).toBuffer()
        : await img.resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 82 }).toBuffer();
      if (isFavicon) {
        fs.writeFileSync(path.join(path.dirname(file), 'apple-touch-icon.png'), await sharp(file, { density: 300 }).resize(180, 180).png().toBuffer());
      }
      fs.writeFileSync(out, buf);
      moveToBackup(file);
      map[urlOf(file)] = urlOf(out);
      before += size; after += buf.length;
      console.log(`${kb(size).padStart(8)} -> ${kb(buf.length).padStart(7)}  ${urlOf(out)}`);
    }
  } catch (err) {
    console.warn(`skipped ${urlOf(file)}: ${err.message}`);
  }
}

fs.writeFileSync(mapFile, JSON.stringify(map, null, 2));

// Point the saved content at the new files.
const rewrite = (s) => Object.entries(map).reduce((acc, [from, to]) => acc.split(from).join(to), s);
for (const f of ['data/seed.json', 'data/local-db.json', 'components/admin/blocks.js']) {
  const p = path.join(root, f);
  if (fs.existsSync(p)) fs.writeFileSync(p, rewrite(fs.readFileSync(p, 'utf8')));
}

console.log(`\nSaved ${((before - after) / 1048576).toFixed(1)} MB (${(before / 1048576).toFixed(1)} MB -> ${(after / 1048576).toFixed(1)} MB). Originals are in _originals/.`);
