// Generate favicon/app-icon dari logo (public/assets/owner.jpeg) memakai sharp.
// Jalankan dari root project: node scripts/make-favicon.mjs
// Menghasilkan: app/icon.png, app/apple-icon.png, app/favicon.ico
import sharp from "sharp";
import { writeFileSync } from "fs";
import path from "path";

const ROOT = process.cwd();
const SRC = path.join(ROOT, "public/assets/owner.jpeg");

// Crop persegi meniru logo di navbar: object-fit cover, object-position 50% 40%
// (horizontal tengah, vertikal 40% dari atas).
async function square(size) {
  const meta = await sharp(SRC).metadata();
  const side = Math.min(meta.width, meta.height);
  const left = Math.round((meta.width - side) * 0.5);
  const top = Math.round((meta.height - side) * 0.4);
  return await sharp(SRC)
    .extract({ left, top, width: side, height: side })
    .resize(size, size)
    .ensureAlpha() // paksa RGBA — decoder ICO Next/Turbopack menolak PNG non-RGBA
    .png({ palette: false })
    .toBuffer();
}

// Rakit beberapa PNG jadi satu .ico (format ICO boleh membungkus PNG).
function pngToIco(items) {
  const count = items.length;
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type = icon
  header.writeUInt16LE(count, 4);
  let offset = 6 + count * 16;
  const dirs = [];
  for (const { size, buffer } of items) {
    const dir = Buffer.alloc(16);
    dir.writeUInt8(size >= 256 ? 0 : size, 0); // width (0 => 256)
    dir.writeUInt8(size >= 256 ? 0 : size, 1); // height
    dir.writeUInt8(0, 2); // palette count
    dir.writeUInt8(0, 3); // reserved
    dir.writeUInt16LE(1, 4); // color planes
    dir.writeUInt16LE(32, 6); // bits per pixel
    dir.writeUInt32LE(buffer.length, 8); // image size
    dir.writeUInt32LE(offset, 12); // image offset
    offset += buffer.length;
    dirs.push(dir);
  }
  return Buffer.concat([header, ...dirs, ...items.map((i) => i.buffer)]);
}

async function main() {
  writeFileSync(path.join(ROOT, "app/icon.png"), await square(256));
  writeFileSync(path.join(ROOT, "app/apple-icon.png"), await square(180));

  const ico = pngToIco([
    { size: 16, buffer: await square(16) },
    { size: 32, buffer: await square(32) },
    { size: 48, buffer: await square(48) },
  ]);
  writeFileSync(path.join(ROOT, "app/favicon.ico"), ico);

  console.log("OK: app/icon.png, app/apple-icon.png, app/favicon.ico dibuat.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
