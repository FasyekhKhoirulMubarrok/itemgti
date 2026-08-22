// Seed idempoten (aman dijalankan berulang). Dipakai dev & container produksi.
// Jalankan: node prisma/seed.mjs
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const ACCOUNTS = [
  { code: "A7217", price: 130000, status: "Ready", note: "Bisa tuker tambah, harga bisa less kalau ambil lebih dari satu." },
  { code: "A7218", price: 285000, status: "Ready", note: "Akun bersih, tanpa ban record. Bisa tuker tambah." },
  { code: "A7205", price: 640000, status: "Sold", note: "Sudah terjual — akun sejenis bisa kami carikan, chat aja." },
  { code: "A7221", price: 96000, status: "Ready", note: "Cocok buat pemula yang mau mulai tanpa dari nol." },
  { code: "A7223", price: 410000, status: "Ready", note: "Isi world set lengkap, siap dipakai farming." },
  { code: "A7199", price: 1250000, status: "Sold", note: "Akun koleksi, sudah terjual." },
];
const SPECS = ["Login Growtopia Legacy", "Ready Change Email", "Ready Change Name"];

const FAQ = [
  { q: "Aman gak kalau bayar duluan?", a: "Aman. Store kami berdiri dari 2021 dan sudah menghandle lebih dari jutaan transaksi. Bukti testi bisa kamu lihat di website ini dan lebih banyak lagi di Instagram @itemgtii." },
  { q: "Minimal transaksi berapa?", a: "Kami tidak ada minimal transaksi, baik jual maupun beli. Kami sangat terbuka dengan customer baru, jadi jangan ragu untuk transaksi." },
  { q: "Berapa lama prosesnya?", a: "Untuk pengiriman dan penjualan DL kami pastikan diproses kurang dari 1 menit.\nUntuk jual/beli akun prosesnya hanya 5–20 menit." },
  { q: "Bisa nego harga?", a: "Bisa banget kalau kamu transaksi dengan nominal besar. Kami sangat terbuka untuk negosiasi harga." },
  { q: "Metode pembayaran apa saja?", a: "QRIS, E-Wallet (DANA, OVO, GoPay, ShopeePay), transfer Bank Indonesia (BCA, BRI, Mandiri, SeaBank), Bank Malaysia (Touch n Go, Maybank) dan juga Crypto (USDT, BTC)." },
  { q: "Cara jual akun ke itemgti?", a: "Chat WhatsApp kami, kirim detail akun dan screenshot isinya. Setelah harga sepakat, prosesnya 5–20 menit dan dana langsung kami transfer." },
  { q: "Jasa midman biayanya berapa?", a: "Untuk jasa ini kamu bisa langsung chat kami saja, karena setiap jumlah bisa berbeda ratenya — yang tentunya bersahabat." },
];

const REVIEWS = [
  { name: "Rizky A.", rating: 5, service: "Jual DL", comment: "Fast banget, 2 menit DL langsung masuk. Rate paling enak sejauh ini." },
  { name: "Dimas P.", rating: 5, service: "Akun Growtopia", comment: "Akun sesuai deskripsi, data diserahin lengkap. No drama, recommended." },
  { name: "Fahri N.", rating: 5, service: "Jasa Take BGL Donation Box", comment: "Take donation box lancar, adminnya jelasin step by step. Mantap!" },
  { name: "Yoga S.", rating: 4, service: "Beli BGL", comment: "Proses cepat, chat dibales ramah. Sempet nunggu bentar tapi tetap aman." },
  { name: "Bagas W.", rating: 5, service: "Midman", comment: "Midman-nya jelas, dua pihak enak. Udah langganan dari 2022." },
  { name: "Nabil R.", rating: 5, service: "Jual DL", comment: "Jam 1 pagi masih dilayani, transfer duluan tetep aman. Terpercaya." },
];

async function main() {
  await prisma.settings.upsert({ where: { id: 1 }, update: {}, create: { id: 1 } });

  if ((await prisma.account.count()) === 0) {
    await prisma.account.createMany({
      data: ACCOUNTS.map((a, i) => ({
        code: a.code,
        price: a.price,
        status: a.status,
        note: a.note,
        specs: JSON.stringify(SPECS),
        position: i,
      })),
    });
  }

  if ((await prisma.faq.count()) === 0) {
    await prisma.faq.createMany({ data: FAQ.map((f, i) => ({ q: f.q, a: f.a, position: i })) });
  }

  if ((await prisma.review.count()) === 0) {
    await prisma.review.createMany({
      data: REVIEWS.map((r) => ({
        name: r.name,
        rating: r.rating,
        service: r.service,
        comment: r.comment,
        status: "approved",
      })),
    });
  }

  console.log("Seed selesai.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
