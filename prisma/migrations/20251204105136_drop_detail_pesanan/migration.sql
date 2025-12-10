/*
  Warnings:

  - You are about to drop the `detail_pesanan` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `detail_pesanan` DROP FOREIGN KEY `Detail_Pesanan_pesanan_id_fkey`;

-- DropTable
DROP TABLE `detail_pesanan`;
