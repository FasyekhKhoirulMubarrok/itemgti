// Data testimoni contoh (20 entri) — meniru prototipe handoff.
// Gambar memakai screenshot dari admin bila ada, jika tidak pakai placeholder.

export const NAMES = ["Rizky A.","Dimas P.","Fahri N.","Yoga S.","Bagas W.","Nabil R.","Alvin K.","Reza M.","Galih T.","Hendra L.","Iqbal F.","Julian D.","Kevin A.","Lukman H.","Maulana Z.","Naufal B.","Oscar P.","Putra E.","Qori S.","Raka V."];
export const CITIES = ["Jakarta","Bandung","Surabaya","Medan","Semarang","Makassar","Depok","Bekasi","Malang","Palembang","Bogor","Yogyakarta","Denpasar","Solo","Batam","Pekanbaru","Samarinda","Manado","Padang","Cirebon"];
export const AMOUNTS = ["25 DL","1 BGL","120 DL","3 BGL","60 DL","2 BGL","200 DL","40 DL","5 BGL","15 DL","80 DL","1 BGL","300 DL","10 DL","4 BGL","55 DL","90 DL","2 BGL","35 DL","150 DL"];
export const T_ID = ["Fast banget, 2 menit langsung masuk.","Rate paling enak sejauh ini, aman.","Chat dibales cepet, prosesnya rapi.","Udah langganan, nggak pernah kecewa.","Nego dikasih, mantap ownernya.","Transfer duluan tetep aman, terpercaya.","Take donation box lancar, thanks!","Midman-nya jelas, dua pihak enak.","Bayar QRIS gampang banget.","Jam 1 pagi masih dilayani, gokil.","Akun sesuai deskripsi, no drama.","Beli BGL langsung dikirim, cepat.","Sudah 5x transaksi, selalu aman.","Adminnya sabar jelasin ke pemula.","Harga update terus, transparan.","Proses di bawah 1 menit, gila cepetnya.","Recommended buat nominal besar.","Data akun diserahin lengkap semua.","Dari 2022 langganan di sini.","Best store buat jual DL."];
export const T_EN = ["Super fast, in within 2 minutes.","Best rate so far, and safe.","Quick replies, tidy process.","Regular customer, never let down.","Got a nego, great owner.","Paid first and still safe — trusted.","Donation box take went smooth, thanks!","Clear midman terms, good for both.","QRIS payment was so easy.","Served at 1am, insane service.","Account matched the listing exactly.","Bought BGL, delivered instantly.","5 deals in, always safe.","Admin patiently explained everything.","Rates always updated, transparent.","Under a minute — crazy fast.","Recommended for big amounts.","Full account data handed over.","Been buying here since 2022.","Best store to sell DL."];

export type TestiEntry = {
  index: number;
  name: string;
  city: string;
  amount: string;
  quoteId: string;
  quoteEn: string;
  image: string;
};

const PLACEHOLDER = "/assets/testi-placeholder.jpeg";

/** Bangun 20 entri; images = daftar path screenshot dari admin (boleh kosong). */
export function buildTestimonials(images: string[]): TestiEntry[] {
  return NAMES.map((name, i) => ({
    index: i,
    name,
    city: CITIES[i],
    amount: AMOUNTS[i],
    quoteId: T_ID[i],
    quoteEn: T_EN[i],
    image: images.length ? images[i % images.length] : PLACEHOLDER,
  }));
}
