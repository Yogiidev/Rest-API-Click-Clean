/*
  Warnings:

  - You are about to drop the column `alamat_id` on the `pesanan` table. All the data in the column will be lost.
  - Added the required column `alamat` to the `Pesanan` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `pesanan` DROP FOREIGN KEY `Pesanan_alamat_id_fkey`;

-- AlterTable
ALTER TABLE `pesanan` DROP COLUMN `alamat_id`,
    ADD COLUMN `alamat` VARCHAR(191) NOT NULL,
    MODIFY `total_kg` DECIMAL(10, 2) NULL,
    MODIFY `total_harga` DECIMAL(10, 2) NULL;
