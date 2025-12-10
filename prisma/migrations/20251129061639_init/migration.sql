/*
  Warnings:

  - You are about to drop the column `deskripsi` on the `layanan` table. All the data in the column will be lost.
  - You are about to drop the column `waktu_jemput` on the `layanan` table. All the data in the column will be lost.
  - You are about to drop the column `waktu_jemput` on the `pesanan` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `layanan` DROP COLUMN `deskripsi`,
    DROP COLUMN `waktu_jemput`;

-- AlterTable
ALTER TABLE `pesanan` DROP COLUMN `waktu_jemput`,
    ADD COLUMN `waktu_id` INTEGER NULL;

-- CreateTable
CREATE TABLE `Waktu_Jemput` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `waktu` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateIndex
CREATE INDEX `Pesanan_waktu_id_idx` ON `Pesanan`(`waktu_id`);

-- AddForeignKey
ALTER TABLE `Pesanan` ADD CONSTRAINT `Pesanan_waktu_id_fkey` FOREIGN KEY (`waktu_id`) REFERENCES `Waktu_Jemput`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
