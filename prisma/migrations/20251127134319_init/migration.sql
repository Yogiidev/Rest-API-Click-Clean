/*
  Warnings:

  - You are about to alter the column `waktu_jemput` on the `layanan` table. The data in that column could be lost. The data in that column will be cast from `DateTime(3)` to `Enum(EnumId(3))`.
  - You are about to alter the column `waktu_jemput` on the `pesanan` table. The data in that column could be lost. The data in that column will be cast from `DateTime(3)` to `Enum(EnumId(3))`.

*/
-- AlterTable
ALTER TABLE `layanan` MODIFY `waktu_jemput` ENUM('pagi', 'siang', 'malam') NULL;

-- AlterTable
ALTER TABLE `pesanan` MODIFY `waktu_jemput` ENUM('pagi', 'siang', 'malam') NULL;
