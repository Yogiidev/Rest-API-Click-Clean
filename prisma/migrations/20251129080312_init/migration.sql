/*
  Warnings:

  - You are about to drop the column `metode_pembayaran` on the `pesanan` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `pesanan` DROP COLUMN `metode_pembayaran`,
    ADD COLUMN `metode_id` INTEGER NULL;

-- CreateTable
CREATE TABLE `Metode_Pembayaran` (
    `metode_id` INTEGER NOT NULL AUTO_INCREMENT,
    `nama` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`metode_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateIndex
CREATE INDEX `Pesanan_metode_id_idx` ON `Pesanan`(`metode_id`);

-- AddForeignKey
ALTER TABLE `Pesanan` ADD CONSTRAINT `Pesanan_metode_id_fkey` FOREIGN KEY (`metode_id`) REFERENCES `Metode_Pembayaran`(`metode_id`) ON DELETE SET NULL ON UPDATE CASCADE;
