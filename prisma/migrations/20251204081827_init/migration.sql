/*
  Warnings:

  - Added the required column `harga_subtotal` to the `Detail_Pesanan` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `detail_pesanan` ADD COLUMN `harga_subtotal` DECIMAL(10, 2) NOT NULL,
    ADD COLUMN `potongan_promo` DECIMAL(10, 2) NULL;
