# syntax=docker/dockerfile:1

# ─── Base ────────────────────────────────────────────────────────────────────
FROM node:20-bookworm-slim AS base
# openssl dibutuhkan Prisma; ca-certificates untuk HTTPS.
RUN apt-get update -y && apt-get install -y --no-install-recommends openssl ca-certificates \
  && rm -rf /var/lib/apt/lists/*
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

# ─── Dependencies (+ prisma generate via postinstall) ───────────────────────
FROM base AS deps
COPY package.json package-lock.json ./
COPY prisma ./prisma
RUN npm ci

# ─── Builder ─────────────────────────────────────────────────────────────────
FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# DATABASE_URL dummy hanya agar build tidak gagal; runtime pakai env asli.
ENV DATABASE_URL="file:/tmp/build.db"
RUN npx prisma generate && npm run build

# ─── Runner (image akhir) ────────────────────────────────────────────────────
FROM base AS runner
ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

# Output standalone Next.js (server.js + node_modules ter-trace)
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public

# Prisma: skema, migrasi, seed + @prisma/client & engine.
# Migrasi dijalankan lewat prisma/migrate.mjs (pakai @prisma/client saja,
# tanpa CLI prisma) agar tidak butuh dependency CLI di image produksi.
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/node_modules/@prisma ./node_modules/@prisma
COPY --from=builder /app/node_modules/.prisma ./node_modules/.prisma
# Pastikan binary sharp (resize gambar) tersedia
COPY --from=builder /app/node_modules/sharp ./node_modules/sharp
COPY --from=builder /app/node_modules/@img ./node_modules/@img

COPY docker-entrypoint.sh ./docker-entrypoint.sh
RUN chmod +x ./docker-entrypoint.sh

EXPOSE 3000
ENTRYPOINT ["./docker-entrypoint.sh"]
