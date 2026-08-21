import "server-only";
import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";
import bcrypt from "bcryptjs";

export const SESSION_COOKIE = "itg_admin";
const MAX_AGE = 60 * 60 * 24 * 7; // 7 hari

function secretKey(): Uint8Array {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 16) {
    throw new Error("SESSION_SECRET belum diset (min 16 karakter).");
  }
  return new TextEncoder().encode(secret);
}

/** Bandingkan password dengan hash bcrypt di env (disimpan sebagai base64). */
export async function verifyPassword(pw: string): Promise<boolean> {
  const raw = process.env.ADMIN_PASSWORD_HASH;
  if (!raw) return false;
  // Hash disimpan base64 agar "$" bcrypt tidak dirusak variable-expansion .env.
  // Tetap dukung hash mentah ("$2...") untuk kompatibilitas.
  let hash = raw;
  if (!raw.startsWith("$")) {
    try {
      hash = Buffer.from(raw, "base64").toString("utf8");
    } catch {
      hash = raw;
    }
  }
  try {
    return await bcrypt.compare(pw, hash);
  } catch {
    return false;
  }
}

export async function createSessionToken(): Promise<string> {
  return new SignJWT({ role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${MAX_AGE}s`)
    .sign(secretKey());
}

export async function isValidSession(token?: string): Promise<boolean> {
  if (!token) return false;
  try {
    const { payload } = await jwtVerify(token, secretKey());
    return payload.role === "admin";
  } catch {
    return false;
  }
}

/** Dipakai di Server Component / route handler untuk cek login. */
export async function isLoggedIn(): Promise<boolean> {
  const store = await cookies();
  return isValidSession(store.get(SESSION_COOKIE)?.value);
}

export const sessionCookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: MAX_AGE,
};
