import FadeInWhenVisible from "@/app/components/FadeInWhenVisible";
import ProductList from "@/app/components/ProductList";
import { prisma } from "@/prisma/client";
import { Metadata } from "next";
import React from "react";

const WaterFilterPage = async () => {
  const products = await prisma.product.findMany({
    where: {
      category: "WATER_FILTER",
    },
    include: { images: true },
  });
  return (
    <>
      <FadeInWhenVisible>
        <ProductList products={products} title="Máy Lọc Nước" />
      </FadeInWhenVisible>
    </>
  );
};

export const metadata: Metadata = {
  title: "Sản phẩm Máy Lọc Nước",
  description: "Sản phẩm Máy Lọc Nước",
};

export default WaterFilterPage;
