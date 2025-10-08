/*
  Warnings:

  - The values [OTHER] on the enum `Product_brand` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterTable
ALTER TABLE `product` MODIFY `brand` ENUM('AQUA', 'SAMSUNG', 'LG', 'TOSHIBA', 'PANASONIC', 'SUNHOUSE', 'SONY', 'TCL', 'SANAKY', 'DRACA', 'SENKO', 'HITACHI', 'OTHER_BRAND') NOT NULL DEFAULT 'AQUA';
