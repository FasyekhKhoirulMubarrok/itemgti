# itemgti — Website + Admin (Next.js)

Toko digital Growtopia (jual & beli DL / BGL, akun, midman, take BGL Donation Box).
Satu website publik (id/en) + halaman admin untuk mengatur rate, katalog akun, FAQ,
banner, testimoni, dan kontak.

## Tech stack

| Bagian        | Teknologi                                              |
| ------------- | ------------------------------------------------------ |
| Framework     | Next.js 16 (App Router) + React 19 + TypeScript        |
| Styling       | Tailwind CSS v4 + CSS design tokens (tema "itemgti")   |
| Database      | SQLite via **Prisma 6**                                |
| Upload gambar | Route handler + **sharp** (auto-resize) → `public/uploads` |
| Auth admin    | Password (hash bcrypt) + cookie session JWT (**jose**) |
| Bahasa        | id / en (client-side, cookie-persisted)                |
| Deploy        | **Docker + docker-compose** (standalone build)         |

## Struktur singkat

```
app/            # halaman (/, /katalog, /faq, /admin) + /api/admin/*
components/     # UI: navbar, hero, rate+kalkulator, katalog, admin, dll
lib/            # data (Prisma), auth, i18n, format, tipe
prisma/         # schema.prisma, migrations, seed.mjs
public/assets/  # aset bawaan (logo, ikon WA/IG, placeholder) — masuk image
public/uploads/ # gambar upload admin — disimpan di VOLUME (persisten)
scripts/        # hash-password.mjs
design_handoff_itemgti/  # referensi desain asli (tidak dipakai runtime)
```

---

## Menjalankan di lokal (development)

```bash
# 1. Install dependency
npm install

# 2. Siapkan environment
cp .env.example .env        # lalu edit bila perlu

# 3. Migrasi + seed database (SQLite dibuat di prisma/dev.db)
npx prisma migrate deploy
npm run db:seed

# 4. Jalankan
npm run dev                 # http://localhost:3000
```

- Website: <http://localhost:3000>
- Admin: <http://localhost:3000/admin> — password default **`itemgtii123`**

`npm run db:studio` membuka Prisma Studio untuk melihat/mengedit data langsung.

---

## Deploy ke VPS (Docker)

Prasyarat di VPS: **Docker** + **Docker Compose** (`docker compose version`).

```bash
# 1. Salin project ke VPS (git clone / scp / rsync), lalu masuk foldernya
cd itemgti

# 2. Buat file .env produksi
cp .env.example .env
nano .env
```

Isi `.env` minimal:

```env
SESSION_SECRET="<hasil: openssl rand -base64 48>"
ADMIN_PASSWORD_HASH="<hasil: node scripts/hash-password.mjs 'passwordkuat'>"
```

> `DATABASE_URL` untuk container sudah di-set otomatis oleh `docker-compose.yml`
> (`file:/data/prod.db`), jadi tidak perlu diisi di `.env`.

```bash
# 3. Build & jalankan
docker compose up -d --build

# 4. Cek log (migrasi + seed berjalan otomatis saat start)
docker compose logs -f web
```

App berjalan di `http://<IP-VPS>:3000`. Migrasi & seed dijalankan otomatis oleh
`docker-entrypoint.sh` setiap start (seed bersifat idempoten — tidak menimpa data).

### Data persisten

Dua named volume Docker menjaga data tetap ada saat rebuild/redeploy:

- `itemgti-data` → database SQLite (`/data/prod.db`)
- `itemgti-uploads` → gambar upload admin (`/app/public/uploads`)

### Nginx reverse proxy + HTTPS (disarankan)

Arahkan domain ke VPS, lalu pasang Nginx di depan container:

```nginx
server {
  server_name itemgti.com www.itemgti.com;
  client_max_body_size 20m;              # izinkan upload gambar

  location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}
```

Lalu terbitkan sertifikat gratis: `sudo certbot --nginx -d itemgti.com -d www.itemgti.com`.
(Cookie session admin otomatis `Secure` saat `NODE_ENV=production`, jadi butuh HTTPS.)

### Update versi baru

```bash
git pull
docker compose up -d --build
```

### Backup & restore

```bash
# Backup database
docker run --rm -v itemgti-data:/data -v "$PWD":/backup alpine \
  cp /data/prod.db /backup/prod-backup.db

# Backup gambar upload
docker run --rm -v itemgti-uploads:/u -v "$PWD":/backup alpine \
  tar czf /backup/uploads-backup.tar.gz -C /u .
```

---

## Ganti password admin

```bash
node scripts/hash-password.mjs "passwordbarumu"
# tempel output ke ADMIN_PASSWORD_HASH di .env, lalu:
docker compose up -d            # restart agar env baru terbaca
```

## Kontak & konten

Semua konten dinamis (rate, katalog, FAQ, promo, banner, testimoni, nomor WA,
username IG, link saluran, status online/jam buka) diatur dari **/admin** — tidak
perlu ubah kode. Tekan **Simpan perubahan** untuk menyimpan; perubahan rate dicatat
di riwayat (5 terakhir).

## Catatan

- Situs mencantumkan bahwa itemgti **tidak berafiliasi dengan Ubisoft/Growtopia**.
- Bahasa id/en mengganti teks UI secara langsung (meniru desain asli). Konten yang
  diketik admin (mis. catatan akun) ditampilkan apa adanya di kedua bahasa.
