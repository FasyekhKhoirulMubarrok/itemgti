// Runner migrasi ringan tanpa CLI Prisma (agar tidak butuh dependency CLI di
// image produksi). Menerapkan tiap prisma/migrations/*/migration.sql secara
// berurutan & idempoten, melacaknya di tabel _applied_migrations.
//
// Jalankan: node prisma/migrate.mjs
import { PrismaClient } from "@prisma/client";
import { readFileSync, readdirSync, existsSync } from "fs";
import path from "path";

const prisma = new PrismaClient();
const dir = path.join(process.cwd(), "prisma", "migrations");

async function main() {
  await prisma.$executeRawUnsafe(
    `CREATE TABLE IF NOT EXISTS "_applied_migrations" ("name" TEXT PRIMARY KEY, "appliedAt" DATETIME DEFAULT CURRENT_TIMESTAMP)`
  );

  const appliedRows = await prisma.$queryRawUnsafe(
    `SELECT name FROM "_applied_migrations"`
  );
  const applied = new Set(appliedRows.map((r) => r.name));

  const dirs = existsSync(dir)
    ? readdirSync(dir)
        .filter((d) => /^\d/.test(d))
        .sort()
    : [];

  for (const name of dirs) {
    if (applied.has(name)) continue;
    const file = path.join(dir, name, "migration.sql");
    if (!existsSync(file)) continue;

    const sql = readFileSync(file, "utf8");
    // Pisah per statement (buang baris komentar), lalu jalankan satu-satu.
    const statements = sql
      .split(";")
      .map((chunk) =>
        chunk
          .split("\n")
          .filter((line) => !line.trim().startsWith("--"))
          .join("\n")
          .trim()
      )
      .filter(Boolean);

    for (const stmt of statements) {
      try {
        await prisma.$executeRawUnsafe(stmt);
      } catch (err) {
        // Idempoten: bila objek sudah ada (skema dibuat sebelum tabel pelacak
        // ini ada, atau migrasi ini pernah setengah jalan), lewati statement itu
        // dan tetap tandai migrasi sebagai diterapkan. Error lain tetap dilempar.
        const msg = String(err?.message || err);
        if (/already exists|duplicate column/i.test(msg)) {
          const line = msg.split("\n").map((l) => l.trim()).filter(Boolean)[0] || "objek sudah ada";
          console.warn("  · dilewati:", line);
          continue;
        }
        throw err;
      }
    }

    await prisma.$executeRawUnsafe(
      `INSERT INTO "_applied_migrations" ("name") VALUES (?)`,
      name
    );
    console.log("  ✓ migrasi diterapkan:", name);
  }

  console.log("Database siap.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
