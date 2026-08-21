#!/bin/sh
set -e

# Pastikan folder data (SQLite) & uploads ada.
mkdir -p /data /app/uploads

echo "→ Menjalankan migrasi database..."
node prisma/migrate.mjs

echo "→ Seeding data awal (idempoten)..."
node prisma/seed.mjs || echo "  (seed dilewati)"

echo "→ Menjalankan server Next.js di :${PORT}"
exec node server.js
