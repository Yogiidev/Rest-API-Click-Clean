/*
  Warnings:

  - The primary key for the `waktu_jemput` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `waktu_id` on the `waktu_jemput` table. All the data in the column will be lost.
  - Added the required column `id` to the `Waktu_Jemput` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `pesanan` DROP FOREIGN KEY `Pesanan_waktu_id_fkey`;

-- AlterTable
ALTER TABLE `waktu_jemput` DROP PRIMARY KEY,
    DROP COLUMN `waktu_id`,
    ADD COLUMN `id` INTEGER NOT NULL AUTO_INCREMENT,
    ADD PRIMARY KEY (`id`);

-- AddForeignKey
ALTER TABLE `Pesanan` ADD CONSTRAINT `Pesanan_waktu_id_fkey` FOREIGN KEY (`waktu_id`) REFERENCES `Waktu_Jemput`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
