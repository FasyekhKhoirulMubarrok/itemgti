import "server-only";
import path from "path";

// Folder penyimpanan gambar upload admin — DI LUAR public/ karena
// `next start` (produksi) tidak menyajikan file yang ditambahkan setelah start.
// Gambar disajikan lewat route handler app/uploads/[...file]/route.ts.
// Di Docker, folder ini dipetakan ke volume persisten.
export const UPLOAD_DIR = process.env.UPLOADS_DIR
  ? path.resolve(process.env.UPLOADS_DIR)
  : path.join(process.cwd(), "uploads");
