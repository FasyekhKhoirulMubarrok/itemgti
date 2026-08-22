import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isLoggedIn } from "@/lib/auth";

export const runtime = "nodejs";

// Moderasi ulasan (admin). Aksi langsung diterapkan — TIDAK lewat snapshot-save,
// agar tidak balapan dengan ulasan baru yang masuk dari pengunjung.
export async function POST(req: Request) {
  if (!(await isLoggedIn())) {
    return NextResponse.json({ error: "Tidak diizinkan." }, { status: 401 });
  }

  let body: { action?: unknown; id?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Payload tidak valid." }, { status: 400 });
  }

  const id = Math.round(Number(body.id));
  const action = String(body.action ?? "");
  if (!Number.isFinite(id)) {
    return NextResponse.json({ error: "ID tidak valid." }, { status: 400 });
  }

  try {
    if (action === "approve") {
      await prisma.review.update({ where: { id }, data: { status: "approved" } });
    } else if (action === "unapprove") {
      await prisma.review.update({ where: { id }, data: { status: "pending" } });
    } else if (action === "delete") {
      await prisma.review.delete({ where: { id } });
    } else {
      return NextResponse.json({ error: "Aksi tidak dikenal." }, { status: 400 });
    }
  } catch {
    // Kemungkinan ulasan sudah dihapus dari tab lain.
    return NextResponse.json({ error: "Ulasan tidak ditemukan." }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
