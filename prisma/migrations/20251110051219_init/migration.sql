/*
  Warnings:

  - You are about to drop the column `otp_verified` on the `user` table. All the data in the column will be lost.
  - You are about to alter the column `role` on the `user` table. The data in that column could be lost. The data in that column will be cast from `Enum(EnumId(0))` to `Enum(EnumId(0))`.

*/
-- AlterTable
ALTER TABLE `user` DROP COLUMN `otp_verified`,
    MODIFY `role` ENUM('user', 'kurir', 'admin') NOT NULL DEFAULT 'user';

-- CreateTable
CREATE TABLE `Alamat` (
    `alamat_id` INTEGER NOT NULL AUTO_INCREMENT,
    `user_id` INTEGER NOT NULL,
    `alamat_lengkap` VARCHAR(191) NOT NULL,
    `is_default` BOOLEAN NOT NULL DEFAULT false,

    INDEX `Alamat_user_id_idx`(`user_id`),
    PRIMARY KEY (`alamat_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Promo` (
    `promo_id` INTEGER NOT NULL AUTO_INCREMENT,
    `kode_promo` VARCHAR(191) NOT NULL,
    `deskripsi` VARCHAR(191) NULL,
    `tipe_diskon` VARCHAR(191) NOT NULL,
    `nilai_diskon` DECIMAL(10, 2) NOT NULL,
    `minimal_kg` DECIMAL(10, 2) NOT NULL,
    `aktif_dari` DATETIME(3) NOT NULL,
    `aktif_sampai` DATETIME(3) NOT NULL,
    `status` BOOLEAN NOT NULL DEFAULT true,
    `admin_id` INTEGER NULL,

    UNIQUE INDEX `Promo_kode_promo_key`(`kode_promo`),
    INDEX `Promo_admin_id_idx`(`admin_id`),
    PRIMARY KEY (`promo_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Layanan` (
    `layanan_id` INTEGER NOT NULL AUTO_INCREMENT,
    `nama_layanan` VARCHAR(191) NOT NULL,
    `harga_per_kg` DECIMAL(10, 2) NOT NULL,
    `estimasi_hari` INTEGER NOT NULL,
    `deskripsi` VARCHAR(191) NULL,

    PRIMARY KEY (`layanan_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Pesanan` (
    `pesanan_id` INTEGER NOT NULL AUTO_INCREMENT,
    `user_id` INTEGER NOT NULL,
    `alamat_id` INTEGER NOT NULL,
    `layanan_id` INTEGER NOT NULL,
    `kurir_id` INTEGER NULL,
    `promo_id` INTEGER NULL,
    `status_pesanan` INTEGER NOT NULL,
    `status_pembayaran` ENUM('belum', 'selesai') NOT NULL DEFAULT 'belum',
    `waktu_jemput` DATETIME(3) NULL,
    `total_kg` DECIMAL(10, 2) NOT NULL,
    `total_harga` DECIMAL(10, 2) NOT NULL,
    `metode_pembayaran` VARCHAR(191) NULL,
    `catatan` VARCHAR(191) NULL,
    `dibuat_pada` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `Pesanan_user_id_idx`(`user_id`),
    INDEX `Pesanan_alamat_id_idx`(`alamat_id`),
    INDEX `Pesanan_layanan_id_idx`(`layanan_id`),
    INDEX `Pesanan_kurir_id_idx`(`kurir_id`),
    INDEX `Pesanan_promo_id_idx`(`promo_id`),
    PRIMARY KEY (`pesanan_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Detail_Pesanan` (
    `detail_id` INTEGER NOT NULL AUTO_INCREMENT,
    `pesanan_id` INTEGER NOT NULL,
    `berat_kg` DECIMAL(10, 2) NOT NULL,
    `harga_subtotal` DECIMAL(10, 2) NOT NULL,
    `potongan_promo` DECIMAL(10, 2) NULL,
    `total_bayar` DECIMAL(10, 2) NOT NULL,

    INDEX `Detail_Pesanan_pesanan_id_idx`(`pesanan_id`),
    PRIMARY KEY (`detail_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Alamat` ADD CONSTRAINT `Alamat_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `User`(`user_id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Promo` ADD CONSTRAINT `Promo_admin_id_fkey` FOREIGN KEY (`admin_id`) REFERENCES `User`(`user_id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Pesanan` ADD CONSTRAINT `Pesanan_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `User`(`user_id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Pesanan` ADD CONSTRAINT `Pesanan_alamat_id_fkey` FOREIGN KEY (`alamat_id`) REFERENCES `Alamat`(`alamat_id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Pesanan` ADD CONSTRAINT `Pesanan_layanan_id_fkey` FOREIGN KEY (`layanan_id`) REFERENCES `Layanan`(`layanan_id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Pesanan` ADD CONSTRAINT `Pesanan_kurir_id_fkey` FOREIGN KEY (`kurir_id`) REFERENCES `User`(`user_id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Pesanan` ADD CONSTRAINT `Pesanan_promo_id_fkey` FOREIGN KEY (`promo_id`) REFERENCES `Promo`(`promo_id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Detail_Pesanan` ADD CONSTRAINT `Detail_Pesanan_pesanan_id_fkey` FOREIGN KEY (`pesanan_id`) REFERENCES `Pesanan`(`pesanan_id`) ON DELETE RESTRICT ON UPDATE CASCADE;
