// Konversi semua foto di assets/image/member/ jadi WebP 800x600 (di folder yang sama).
// Pakai:  npm run img          -> convert, file asli dibiarkan
//         npm run img:clean    -> convert, file asli (jpg/png) dihapus
import { readdir, readFile, writeFile, unlink } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const DIR = path.resolve("assets/image/member");
const W = 800;
const H = 600;
const QUALITY = 90;
const DELETE_ORIGINAL = process.argv.includes("--delete");

if (!existsSync(DIR)) {
  console.error(`Folder tidak ketemu: ${DIR}\nJalankan dari root project.`);
  process.exit(1);
}

const kb = (n) => (n / 1024).toFixed(0) + " KB";
let done = 0,
  skipped = 0;

for (const name of await readdir(DIR)) {
  const ext = path.extname(name).toLowerCase();
  if (![".jpg", ".jpeg", ".png", ".webp"].includes(ext)) continue;

  const src = path.join(DIR, name);
  const dest = path.join(
    DIR,
    path.basename(name, path.extname(name)) + ".webp",
  );
  const input = await readFile(src);
  const meta = await sharp(input).metadata();

  // .webp yang sudah 800x600 dilewati (biar gak di-encode ulang dan turun kualitas)
  if (ext === ".webp" && meta.width === W && meta.height === H) {
    skipped++;
    continue;
  }

  const out = await sharp(input)
    .rotate() // auto-orient dari EXIF (foto HP yang miring)
    .resize(W, H, { fit: "cover", position: "centre" })
    .webp({ quality: QUALITY })
    .toBuffer(); // metadata (GPS, dll) otomatis dibuang

  await writeFile(dest, out);
  if (DELETE_ORIGINAL && src !== dest) await unlink(src);

  console.log(
    `${name} -> ${path.basename(dest)}  ${kb(input.length)} -> ${kb(out.length)}`,
  );
  done++;
}

console.log(`\nSelesai: ${done} dikonversi, ${skipped} dilewati.`);
