/*
  Warnings:

  - You are about to alter the column `category` on the `product` table. The data in that column could be lost. The data in that column will be cast from `VarChar(255)` to `Enum(EnumId(0))`.

*/
-- AlterTable
ALTER TABLE `product` MODIFY `category` ENUM('REFRIGERATOR', 'TV', 'WASHING_MACHINE', 'ELECTRONIC', 'RICE_COOKER', 'GAS_STOVE', 'BIKE', 'ELECTRIC_BIKE', 'WATER_FILTER', 'OTHER') NOT NULL;
