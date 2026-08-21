-- CreateTable
CREATE TABLE "Settings" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT DEFAULT 1,
    "status" TEXT NOT NULL DEFAULT 'online',
    "hours" TEXT NOT NULL DEFAULT '07.00–02.00 WIB',
    "wa" TEXT NOT NULL DEFAULT '62895385024325',
    "ig" TEXT NOT NULL DEFAULT 'itemgtii',
    "chWa" TEXT NOT NULL DEFAULT 'https://whatsapp.com/channel/0029Vav90F46mYPKHVHGZb33',
    "chIg" TEXT NOT NULL DEFAULT 'https://www.instagram.com/channel/AbY7RtLZImZBcYSF/',
    "promo" TEXT NOT NULL DEFAULT 'Rate hari ini sudah update — cek tabel rate atau chat langsung.',
    "dlBuy" INTEGER NOT NULL DEFAULT 335,
    "dlSell" INTEGER NOT NULL DEFAULT 326,
    "bglBuy" INTEGER NOT NULL DEFAULT 33500,
    "bglSell" INTEGER NOT NULL DEFAULT 32600,
    "payments" TEXT NOT NULL DEFAULT '["QRIS","DANA","OVO","GoPay","ShopeePay","BCA","BRI","Mandiri","SeaBank","Touch n Go","Maybank","USDT","BTC"]',
    "banners" TEXT NOT NULL DEFAULT '["","","","",""]',
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "Account" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "code" TEXT NOT NULL,
    "price" INTEGER NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'Ready',
    "specs" TEXT NOT NULL DEFAULT '[]',
    "note" TEXT NOT NULL DEFAULT '',
    "photo" TEXT,
    "position" INTEGER NOT NULL DEFAULT 0,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "Faq" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "q" TEXT NOT NULL,
    "a" TEXT NOT NULL,
    "position" INTEGER NOT NULL DEFAULT 0
);

-- CreateTable
CREATE TABLE "Testimonial" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "image" TEXT NOT NULL,
    "position" INTEGER NOT NULL DEFAULT 0
);

-- CreateTable
CREATE TABLE "RateHistory" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "what" TEXT NOT NULL
);
