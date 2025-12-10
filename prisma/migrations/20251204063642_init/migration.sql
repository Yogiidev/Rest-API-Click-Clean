/*
  Warnings:

  - You are about to drop the column `harga_subtotal` on the `detail_pesanan` table. All the data in the column will be lost.
  - You are about to drop the column `potongan_promo` on the `detail_pesanan` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `detail_pesanan` DROP COLUMN `harga_subtotal`,
    DROP COLUMN `potongan_promo`;
