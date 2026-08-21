// Generate hash password admin (base64) untuk ADMIN_PASSWORD_HASH.
// Base64 dipakai agar tanda "$" pada hash bcrypt tidak dirusak oleh
// variable-expansion .env milik Next.js.
//
// Pakai: node scripts/hash-password.mjs "passwordbaru"
import bcrypt from "bcryptjs";

const pw = process.argv[2];
if (!pw) {
  console.error('Pakai: node scripts/hash-password.mjs "passwordkamu"');
  process.exit(1);
}
const hash = bcrypt.hashSync(pw, 10);
const b64 = Buffer.from(hash, "utf8").toString("base64");
console.log(b64);
