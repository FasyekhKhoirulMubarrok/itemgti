# Handoff: itemgti — Website Branding + Katalog (Next.js)

## Overview
itemgti adalah toko digital Growtopia (berdiri 2021) dengan empat layanan: **jual & beli DL / BGL**, **jual & beli akun Growtopia**, **midman**, dan **jasa take BGL Donation Box**. Deliverable-nya satu website publik + halaman admin sederhana untuk mengatur rate, katalog, FAQ, banner, dan testimoni.

Target implementasi: **Next.js (App Router) + TypeScript + Tailwind CSS**.

## About the Design Files
Semua file `.dc.html` di bundle ini adalah **design reference** — prototipe HTML yang menunjukkan tampilan dan perilaku yang diinginkan, **bukan kode produksi untuk di-copy langsung**. Tugasnya adalah **membangun ulang desain ini di Next.js** dengan pola codebase yang ada (komponen React, Tailwind/CSS Modules, data layer sendiri). Angka, warna, dan copy di dokumen ini adalah sumber kebenaran.

## Fidelity
**High-fidelity.** Warna, tipografi, spacing, radius, shadow, dan copy sudah final. Recreate se-pixel-perfect mungkin.

---

## Halaman / Screens

### 1. Language Gate (overlay, muncul setiap kali halaman utama dibuka)
- **Purpose**: pengunjung memilih Bahasa Indonesia atau English sebelum masuk.
- **Layout**: overlay full-screen, `z-index 90`, background `radial-gradient(120% 90% at 12% 0%, #1c4a63 0%, #121c2e 55%, #0d1524 100%)`, konten `max-width 560px` di tengah, padding 32px.
- **Komponen**: logo 34×34 (radius 4px) + wordmark `itemgti` (Silkscreen 15px); kicker "Pilih bahasa / Select language" (11px, uppercase, letter-spacing .18em, `#9ce9f4`); H1 31px Silkscreen; paragraf 14px `rgba(228,238,251,.62)`; dua tombol: **Bahasa Indonesia** (primary) & **English** (secondary); footer meta 11px: `@itemgtii`, `WA 0895-3850-24325`, `Est. 2021`.
- **Behavior**: klik tombol → set bahasa + tutup overlay. Animasi masuk `translateY(14px) → 0`, opacity 0→1, 500ms ease.

### 2. Navbar (sticky, semua halaman)
- Tinggi ± 50px, padding `11px 40px`, `max-width 1180px`, background `color-mix(in srgb, #121c2e 86%, transparent)` + `backdrop-filter: blur(14px)`, border-bottom 1px `rgba(126,227,242,.20)`.
- Kiri: logo 28×28 + wordmark, lalu **chip status** — border 1px divider, radius 4px, padding `5px 9px`, isi dot 7px (`#7ef2a0` saat online, animasi pulse 2.4s) + label `Online`.
- **Popup status** (klik chip): kartu 238px di bawah chip, `z-index 60`, background `#16233a`, shadow blok; isi: Status, Jam buka (07.00–02.00 WIB), Balas chat (1–2 menit), divider, link Saluran rate WhatsApp & Saluran Instagram.
- Tengah: menu Rate · Kenapa Kami · Cara Transaksi · Katalog · Testimoni · FAQ · Tentang (overflow-x auto, nowrap).
- Kanan: segmented **ID / EN**, tombol primary **Hubungi Kami** (ikon WhatsApp 16px).
- **Responsive**: <1180px menu inline diganti tombol hamburger (menu dropdown vertikal); <760px navbar boleh wrap 2 baris.

### 3. Hero
- Tinggi 520px (mobile 430px), foto owner full-bleed `object-position: 50% 36%`, overlay `linear-gradient(100deg,#0d1524 6%, color-mix(in srgb,#121c2e 76%,transparent) 44%, color-mix(in srgb,#121c2e 18%,transparent) 100%)`.
- Konten kiri (max 640px): baris status (dot pulse + "Online · 07.00–02.00 WIB", 11px uppercase, `#9ce9f4`); H1 37px Silkscreen (mobile 23px) — "JUAL & BELI **DL / BGL** GROWTOPIA, TANPA DRAMA." dengan DL/BGL berwarna `#7ee3f2`; paragraf 15.5px; dua tombol (Order via WhatsApp / Lihat Rate Hari Ini).
- Kanan bawah: tiga blok stat berlatar `color-mix(in srgb,#121c2e 84%,transparent)` + blur: **1jt+** transaksi · **2021** berdiri · **1–2 mnt** balas chat.

### 4. Banner promo (carousel)
- 5 slot, tinggi 360px, autoplay 5.2s, transisi `transform .7s cubic-bezier(.4,0,.2,1)`, dot indikator 24×4px di kanan bawah (aktif = `#7ee3f2`).
- Slot kosong = placeholder drop-image; slot 1 menampilkan caption teks promo dari admin di atas gradient bawah.

### 5. Rate + Kalkulator (`#rate`)
- Grid `1.3fr / 1fr`, gap 20px.
- **Tabel rate**: kolom Item · Kamu Beli · Kamu Jual · Status. Baris: 1 Diamond Lock (DL) Rp 335 / Rp 326; 1 Blue Gem Lock (BGL) Rp 33.500 / Rp 32.600; Jasa Midman — / "Chat untuk rate"; Take BGL Donation Box — / "Chat dulu". Catatan kecil: "Rate bisa berubah kapan saja — konfirmasi dulu via WhatsApp sebelum transfer." Di <760px tabel jadi daftar kartu.
- **Kalkulator**: segmented Saya Beli / Saya Jual, input jumlah (number) + select satuan DL/BGL, output "Estimasi total" 29px `#7ee3f2` + breakdown `{qty} {unit} × {rate}`, tombol block "Order ini via WhatsApp" dengan pesan auto-isi: `Halo itemgti, saya mau beli 100 DL (Rp 33.500)`.

### 6. Kenapa Harus itemgti (`#kenapa`) — 6 kartu grid 3×2
Tiap kartu: padding 20px, background `#16233a`, shadow blok, baris ikon (kotak 36px radius 10px, bg `#173b4b`, emoji 19px) + judul sebaris, body 13px, lalu badge kecil.
1. ✅ **Terpercaya** — "Kami sudah menghandle lebih dari jutaan transaksi karena store kami berdiri dari tahun 2021. Bisa kamu lihat dari testi kami, lebih banyak lagi di Instagram @itemgtii." Badge: Est. 2021 · 1jt+ transaksi.
2. ⚡ **Respon Cepat** — "Chat kamu dibales kurang dari 1–2 menit, dan kirim DL / BGL diproses di bawah 1 menit." Badge: Balas 1–2 menit · Kirim <1 menit.
3. ⏰ **Online 07.00 – 02.00 WIB** — "Tim kami jaga hampir sepanjang hari. Mau order pagi atau tengah malam, tetap ada yang balas." Badge: 19 jam / hari.
4. 🔒 **Harga Update & Ter-Murah** — "Rate jual & beli kami di-update terus dan kami pastikan jadi harga terbaik yang pernah ada." Badge: Update harian.
5. 🤝 **Nego Harga** — "Transaksi besar bisa nego harga. Kami sangat terbuka untuk negosiasi, tinggal chat aja." Badge: Nominal besar.
6. 🛒 **Ready Semua Pembayaran** — "QRIS, E-Wallet, Bank Indonesia, Bank Malaysia dan juga Crypto — semua kami terima." Badge: QRIS · 🇮🇩 Bank & E-Wallet · 🇲🇾 Malaysia · Crypto.

### 7. Cara Transaksi (`#cara`) — 4 kartu
01 Cek rate di web → 02 Chat kami di WhatsApp → 03 Bayar duluan → 04 DL / BGL dikirim (di bawah 1 menit; akun 5–20 menit). Nomor 22px `#7ee3f2`.

### 8. Katalog teaser (`#katalog`, halaman utama)
3 kartu akun (foto 196px + gradient bawah, badge status kiri-atas, **code 22px Silkscreen** kiri-bawah, harga + "atau N DL · can less", label "Detail →"). Seluruh kartu adalah link ke halaman Katalog. Header punya tombol "Lihat semua akun →".

### 9. Testimoni (`#testimoni`) — marquee
Kartu 168px, gambar 250px `object-position: top`, badge nominal kanan-atas, nama + ★★★★★. Animasi `translateX(0 → -50%)` 80s linear infinite, list diduplikasi 2× agar mulus, `animation-play-state: paused` saat hover. Klik kartu → dialog detail (nama, nominal, kutipan, kota, tombol "Lihat di Instagram"). 20 entri.

### 10. Saluran Rate
Panel gradient `linear-gradient(115deg,#16324a 0%, #16324a 55%, #121c2e 100%)`, judul 19px Silkscreen "Dapat pemberitahuan RATE DL & BGL paling awal.", dua tombol: Saluran IG & Saluran WA (ikon PNG asli).

### 11. FAQ teaser (`#faq`) — 3 kartu pertanyaan, link ke halaman FAQ.

### 12. Tentang (`#tentang`)
Dua kolom: teks (2 paragraf + tombol WhatsApp & Instagram) dan kanan foto owner 280px + kartu info (Jam operasional 07.00–02.00 WIB · Berdiri 2021 · Pembayaran QRIS · E-Wallet · Bank · Crypto).

### 13. CTA penutup + Footer
CTA: "Siap transaksi? Chat kami sekarang." (22px Silkscreen) + subline "Tidak ada minimal transaksi — customer baru sangat kami terima." + tombol Chat WhatsApp.
Footer: © 2026 itemgti — Jual & Beli DL / BGL Growtopia; link Instagram @itemgtii · Saluran WhatsApp · Saluran Instagram.

### 14. Floating WA
Desktop: pill fixed kanan-bawah (24px), border 1px `#7ee3f2`, ikon + "Chat Kami". Mobile: bar sticky bawah full-width, background `#173b4b`, teks "Chat itemgti di WhatsApp".

### 15. Halaman Katalog (`Katalog.dc.html`)
Grid kartu akun (3 kolom → 2 → 1), filter segmented Semua / Ready / Sold, search by code, hitungan "N akun", tombol Order per akun, dan panel penutup "Nggak ada yang cocok?".
*Catatan: user meminta versi tabel (kolom Foto · Code · Spesifikasi · Harga · Status · Order) — implementasikan sebagai tabel di desktop dan kartu ringkas di <860px.*

### 16. Halaman FAQ (`FAQ.dc.html`)
Accordion 7 pertanyaan (jawaban lengkap ada di bawah, di bagian Content) + sidebar kartu kontak dan kartu info toko.

### 17. Halaman Admin (`Admin.dc.html`)
- **Login**: password `itemgtii123` (prototipe; di produksi pakai auth nyata). Enter juga submit.
- **Shell**: sticky header (indikator "Ada perubahan belum disimpan" / "Tersimpan ✓", link Lihat website, tombol **Simpan perubahan**, **Logout**) + sidebar 216px sticky dengan 6 panel dan hitungan item, serta daftar **5 perubahan rate terakhir** (format `21 Agu 09.14 — DL beli 340 → 335`).
- **Panel**:
  1. *Umum & Kontak* — segmented Online/Offline, jam operasional, nomor WA, username IG, 2 link saluran, teks promo banner + kartu preview.
  2. *Rate* — 4 input (DL beli/jual, BGL beli/jual) + preview tabel & "100 DL = …".
  3. *Katalog Akun* — **tabel**: Foto (klik untuk upload) · Code · Harga · Status (select Ready/Sold) · Spesifikasi (textarea, 1 baris = 1 poin) · Catatan · Hapus; tombol "+ Tambah akun".
  4. *FAQ* — tambah/edit/hapus pertanyaan & jawaban.
  5. *Pembayaran* — textarea 1 metode per baris + preview tag.
  6. *Banner & Testi* — 5 slot banner (upload/hapus) + upload multi screenshot testimoni dengan thumbnail & hapus.
- **Penyimpanan (prototipe)**: `localStorage['itemgti_admin_v1']`, gambar dikecilkan via canvas (banner max 1400px q0.72; foto akun 900px q0.72; testi 620px q0.70). **Di Next.js ganti dengan API + database + object storage** (lihat rekomendasi di bawah).

---

## Interactions & Behavior
- **Bahasa**: prototipe memakai atribut `data-en` + swap `textContent`. **Di Next.js gunakan i18n yang benar** (`next-intl` atau route `/[locale]`), dua locale: `id` (default) & `en`.
- **Carousel**: interval 5200ms, reset saat dot diklik.
- **Marquee**: CSS keyframes; pause saat hover; prefers-reduced-motion → hentikan animasi.
- **Dialog**: klik backdrop menutup, klik isi tidak (stopPropagation). Tambahkan focus trap + Escape saat implementasi.
- **Kalkulator**: total = qty × rate satuan sesuai mode beli/jual; format `id-ID`.
- **Order WA**: `https://wa.me/62895385024325?text=<encoded>`. Pola pesan: akun → `Halo itemgti, saya minat akun A7217 (Rp 130.000)`; kalkulator → `Halo itemgti, saya mau beli 100 DL (Rp 33.500)`.
- **Responsive breakpoints**: 1180px (menu → hamburger, teks jam disembunyikan), 1020px (grid 3 → 2 kolom), 860px (tabel katalog → kartu), 760px (semua 1 kolom, hero 430px, H1 23px, tombol WA jadi bar bawah).

## State Management
Client state: `lang`, `gateOpen`, `menuOpen`, `statusOpen`, `slide`, `calc{mode, qty, unit}`, `filter`, `query`, `faqOpen`, `modal`.
Server/shared data (dari admin): `status`, `hours`, `wa`, `ig`, `chWa`, `chIg`, `promo`, `rates{dlBuy,dlSell,bglBuy,bglSell}`, `payments[]`, `accounts[{code,price,status,specs[],note,photo}]`, `faq[{q,a}]`, `banners[5]`, `testis[]`, `history[{at,what}]`.

### Rekomendasi Next.js
- `app/(site)/page.tsx` (halaman utama), `app/(site)/katalog/page.tsx`, `app/(site)/faq/page.tsx`, `app/admin/page.tsx`.
- Data di Postgres (Prisma/Drizzle) atau Supabase; gambar ke S3/R2/Vercel Blob — **jangan** simpan data-URL di database.
- Admin diamankan dengan NextAuth/Clerk atau Basic Auth di middleware, bukan password hardcoded.
- Route handler `PATCH /api/settings` + `revalidateTag('settings')` supaya halaman publik ikut ter-update (ISR).
- Rate & katalog di-render server-side (SEO), kalkulator & carousel sebagai client component.

## Design Tokens
Warna: bg `#121c2e` · page `#0d1524` · surface `#16233a` · section `#16324a` · text `#e4eefb` · divider `rgba(126,227,242,.20)` · edge `#0b1020` · shadow `#0d1728`
Accent: 100 `#e2fafd` · 200 `#b9f1f9` · 300 `#9ce9f4` · 400 `#62cfe0` · 500/base `#7ee3f2` · 600 `#3fb3c6` · 700 `#2b8fa2` · 800 `#1f5f6e` · 900 `#173b4b`
Neutral: 500 `#8fa6c4` · 600 `#6d84a2` · 700 `#3a4d69`. Status: online `#7ef2a0`, danger `#ff9d9d`, warning `#ffd98a`.
Radius: semua 4px. Shadow: sm `0 5px 0 #0d1728, 0 0 0 3px #0b1020` · md `0 8px 0 …` · lg `0 12px 0 #0a1220, 0 0 0 3px #0b1020`.
Tipografi: heading **Silkscreen** 400 (Google Fonts, uppercase, letter-spacing 0, text-shadow `0 4px 0 #0b1020`, line-height 1.25–1.3); body **Inter** 400/500. Skala: H1 37/31/23px · H2 18–23px · H6 11px uppercase · body 13–15.5px · meta 10.5–12px.
Spacing: section padding-top 80px; gap kartu 14–16px; padding kartu 18–22px; container 1180px / padding 40px (mobile 18px).

## Assets
Di folder `uploads/` bundle ini: `aset-…-i0i4.jpeg` (foto owner — hero, navbar, Tentang), `aset-…-h6tz.jpeg` (contoh screenshot testi), `akun_foto-…-b2xk.jpeg` (contoh foto akun), `aset-…-y32v.jpeg` (Diamond), `Pemberitahun harga DL BGL.png`, `instagram.png` & `whatsapp.png` (ikon tombol), serta 5 kartu emoji-teks lama (opsional).
Semua aset milik pemilik toko. **Jangan** memakai artwork resmi Growtopia/Ubisoft — situs mencantumkan disclaimer "Tidak berafiliasi dengan Ubisoft maupun Growtopia."
Masih dibutuhkan: 10–20 screenshot chat testi asli, foto per akun katalog, 3–5 banner 1600×720, logo PNG transparan 512×512, ikon metode pembayaran.

## Content — jawaban FAQ (verbatim)
1. **Aman gak kalau bayar duluan?** Aman. Store kami berdiri dari 2021 dan sudah menghandle lebih dari jutaan transaksi. Bukti testi bisa kamu lihat di website ini dan lebih banyak lagi di Instagram @itemgtii.
2. **Minimal transaksi berapa?** Kami tidak ada minimal transaksi, baik jual maupun beli. Kami sangat terbuka dengan customer baru, jadi jangan ragu untuk transaksi.
3. **Berapa lama prosesnya?** Untuk pengiriman dan penjualan DL kami pastikan diproses kurang dari 1 menit. Untuk jual/beli akun prosesnya hanya 5–20 menit.
4. **Bisa nego harga?** Bisa banget kalau kamu transaksi dengan nominal besar. Kami sangat terbuka untuk negosiasi harga.
5. **Metode pembayaran apa saja?** QRIS, E-Wallet (DANA, OVO, GoPay, ShopeePay), transfer Bank Indonesia (BCA, BRI, Mandiri, SeaBank), Bank Malaysia (Touch n Go, Maybank) dan juga Crypto (USDT, BTC).
6. **Cara jual akun ke itemgti?** Chat WhatsApp kami, kirim detail akun dan screenshot isinya. Setelah harga sepakat, prosesnya 5–20 menit dan dana langsung kami transfer.
7. **Jasa midman biayanya berapa?** Untuk jasa ini kamu bisa langsung chat kami saja, karena setiap jumlah bisa berbeda ratenya — yang tentunya bersahabat.

Kontak resmi: WhatsApp `https://wa.me/62895385024325` · Instagram `https://instagram.com/itemgtii` · Saluran WA `https://whatsapp.com/channel/0029Vav90F46mYPKHVHGZb33` · Saluran IG `https://www.instagram.com/channel/AbY7RtLZImZBcYSF/`

## Files
- `ItemGTI.dc.html` — halaman utama (gate bahasa, navbar, hero, banner, rate+kalkulator, 6 alasan, cara transaksi, katalog teaser, testimoni, saluran, FAQ teaser, tentang, CTA, footer).
- `Katalog.dc.html` — halaman katalog akun (filter + search).
- `FAQ.dc.html` — halaman FAQ.
- `Admin.dc.html` — halaman admin (login, 6 panel, riwayat rate).
- `_ds/nocturne-*/styles.css` — token & class design system dasar (Nocturne) sebelum di-override tema diamond/blok; token final ada di bagian Design Tokens di atas.
- `uploads/` — aset.

## Prompt awal untuk Claude Code
> Baca `design_handoff_itemgti/README.md`. Buat aplikasi Next.js (App Router, TypeScript, Tailwind) yang mereplikasi desain di file `.dc.html` pada folder ini: halaman utama, /katalog, /faq, dan /admin. Ikuti design token, copy, dan perilaku persis seperti README. Ganti localStorage dengan Prisma + SQLite untuk dev, upload gambar ke folder /public/uploads via route handler, dan lindungi /admin dengan Basic Auth via middleware. Dukung dua bahasa (id default, en) dengan next-intl.
