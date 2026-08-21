import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Output standalone untuk image Docker yang ramping.
  output: "standalone",
  // Foto akun/banner/testi diunggah ke /public/uploads dan dilayani sebagai <img> biasa,
  // jadi tidak butuh next/image remote patterns.
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
