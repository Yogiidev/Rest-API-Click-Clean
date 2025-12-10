/*
  Warnings:

  - You are about to drop the column `harga_subtotal` on the `detail_pesanan` table. All the data in the column will be lost.
  - You are about to drop the column `potongan_promo` on the `detail_pesanan` table. All the data in the column will be lost.
  - The primary key for the `waktu_jemput` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id` on the `waktu_jemput` table. All the data in the column will be lost.
  - Added the required column `waktu_id` to the `Waktu_Jemput` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `pesanan` DROP FOREIGN KEY `Pesanan_waktu_id_fkey`;

-- AlterTable
ALTER TABLE `detail_pesanan` DROP COLUMN `harga_subtotal`,
    DROP COLUMN `potongan_promo`;

-- AlterTable
ALTER TABLE `waktu_jemput` DROP PRIMARY KEY,
    DROP COLUMN `id`,
    ADD COLUMN `waktu_id` INTEGER NOT NULL AUTO_INCREMENT,
    ADD PRIMARY KEY (`waktu_id`);

-- AddForeignKey
ALTER TABLE `Pesanan` ADD CONSTRAINT `Pesanan_waktu_id_fkey` FOREIGN KEY (`waktu_id`) REFERENCES `Waktu_Jemput`(`waktu_id`) ON DELETE SET NULL ON UPDATE CASCADE;
