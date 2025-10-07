import FadeInWhenVisible from "@/app/components/FadeInWhenVisible";
import ProductList from "@/app/components/ProductList";
import { prisma } from "@/prisma/client";
import { Metadata } from "next";
import React from "react";

const ElectricBikePage = async () => {
  const products = await prisma.product.findMany({
    where: { category: "ELECTRIC_BIKE" },
    include: { images: true },
  });

  return (
    <>
      <FadeInWhenVisible>
        <ProductList products={products} title="Xe Đạp Điện" />
      </FadeInWhenVisible>
    </>
  );
};

export const metadata: Metadata = {
  title: "Sản phẩm Xe Đạp Điện",
  description: "Sản phẩm Xe Đạp Điện",
};

export default ElectricBikePage;
