import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isValidService } from "@/lib/reviews";

export const runtime = "nodejs";

// Endpoint publik: pengunjung kirim ulasan. Masuk sebagai "pending" dan baru
// tampil di website setelah admin meng-approve.
export async function POST(req: Request) {
  let body: {
    name?: unknown;
    rating?: unknown;
    service?: unknown;
    comment?: unknown;
    website?: unknown; // honeypot
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Payload tidak valid." }, { status: 400 });
  }

  // Honeypot: field tersembunyi yang hanya diisi bot. Diam-diam "sukses" lalu buang.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const name = String(body.name ?? "").trim();
  const comment = String(body.comment ?? "").trim();
  const rating = Math.round(Number(body.rating));
  let service = String(body.service ?? "").trim();
  if (service && !isValidService(service)) service = "";

  if (name.length < 2 || name.length > 40) {
    return NextResponse.json({ error: "Nama harus 2–40 karakter." }, { status: 400 });
  }
  if (!Number.isFinite(rating) || rating < 1 || rating > 5) {
    return NextResponse.json({ error: "Pilih rating bintang 1–5." }, { status: 400 });
  }
  if (comment.length < 4 || comment.length > 500) {
    return NextResponse.json({ error: "Ulasan harus 4–500 karakter." }, { status: 400 });
  }

  await prisma.review.create({
    data: { name, rating, service, comment, status: "pending" },
  });

  return NextResponse.json({ ok: true });
}
