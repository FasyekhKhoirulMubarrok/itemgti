import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";
import sharp from "sharp";
import { isLoggedIn } from "@/lib/auth";
import { UPLOAD_DIR } from "@/lib/uploads";

export const runtime = "nodejs";

// Preset ukuran maksimum + kualitas sesuai handoff.
const PRESETS: Record<string, { w: number; q: number }> = {
  banner: { w: 1400, q: 72 },
  account: { w: 900, q: 72 },
  testi: { w: 620, q: 70 },
  default: { w: 1200, q: 75 },
};

export async function POST(req: Request) {
  if (!(await isLoggedIn())) {
    return NextResponse.json({ error: "Tidak diizinkan." }, { status: 401 });
  }

  const form = await req.formData();
  const file = form.get("file");
  const type = String(form.get("type") || "default");
  if (!Object.hasOwn(PRESETS, type)) return NextResponse.json({ error: "Tipe tidak valid" }, { status: 400 });
  const preset = PRESETS[type];

  if (!(file instanceof Blob) || file.size === 0) {
    return NextResponse.json({ error: "File tidak ada." }, { status: 400 });
  }
  if (file.size > 15 * 1024 * 1024) {
    return NextResponse.json({ error: "File terlalu besar (maks 15MB)." }, { status: 400 });
  }

  const input = Buffer.from(await file.arrayBuffer());
  let output: Buffer;
  try {
    output = await sharp(input)
      .rotate() // hormati orientasi EXIF
      .resize({ width: preset.w, withoutEnlargement: true })
      .jpeg({ quality: preset.q })
      .toBuffer();
  } catch {
    return NextResponse.json({ error: "Gambar tidak valid." }, { status: 400 });
  }

  await fs.mkdir(UPLOAD_DIR, { recursive: true });
  const name = `${type}-${Date.now()}-${crypto.randomBytes(4).toString("hex")}.jpg`;
  await fs.writeFile(path.join(UPLOAD_DIR, name), output);

  return NextResponse.json({ path: `/uploads/${name}` });
}
