import { promises as fs } from "fs";
import path from "path";
import { UPLOAD_DIR } from "@/lib/uploads";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const TYPES: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
};

export async function GET(
  _req: Request,
  ctx: { params: Promise<{ file: string[] }> }
) {
  const { file } = await ctx.params;
  // Cegah path traversal: hanya nama file dasar tiap segmen.
  const safe = (file || []).map((s) => path.basename(s));
  const full = path.join(UPLOAD_DIR, ...safe);

  if (!full.startsWith(UPLOAD_DIR)) {
    return new Response("Not found", { status: 404 });
  }

  try {
    const data = await fs.readFile(full);
    const type = TYPES[path.extname(full).toLowerCase()] || "application/octet-stream";
    return new Response(new Uint8Array(data), {
      headers: {
        "Content-Type": type,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
