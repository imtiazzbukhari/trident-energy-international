import sharp from "sharp";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "public", "images");
const files = fs.readdirSync(root).filter((f) => f.endsWith(".png") && !f.startsWith("."));

let saved = 0;
for (const file of files) {
  const full = path.join(root, file);
  const before = fs.statSync(full).size;
  if (before < 250_000) continue;
  const meta = await sharp(full).rotate().metadata();
  const maxW = meta.width && meta.width > 1600 ? 1600 : meta.width;
  const buf = await sharp(full)
    .rotate()
    .resize({ width: maxW, withoutEnlargement: true })
    .png({ compressionLevel: 9, quality: 80, effort: 10 })
    .toBuffer();
  const webp = await sharp(buf).webp({ quality: 72 }).toBuffer();
  if (buf.length < before) {
    fs.writeFileSync(full, buf);
    saved += before - buf.length;
    console.log(`${file}: ${(before / 1024 / 1024).toFixed(2)}MB -> ${(buf.length / 1024 / 1024).toFixed(2)}MB`);
  } else {
    console.log(`${file}: kept (${(before / 1024 / 1024).toFixed(2)}MB)`);
  }
  fs.writeFileSync(full.replace(/\.png$/i, ".webp"), webp);
}
console.log(`total saved ~${(saved / 1024 / 1024).toFixed(2)}MB`);
