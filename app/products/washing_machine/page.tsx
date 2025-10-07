import FadeInWhenVisible from "@/app/components/FadeInWhenVisible";
import ProductList from "@/app/components/ProductList";
import { prisma } from "@/prisma/client";
import { Metadata } from "next";
import React from "react";

const WashingMachinePage = async () => {
  const products = await prisma.product.findMany({
    where: { category: "WASHING_MACHINE" },
    include: { images: true },
  });
  return (
    <>
      <FadeInWhenVisible>
        <ProductList products={products} title="Máy Giặt" />
      </FadeInWhenVisible>
    </>
  );
};

export const metadata: Metadata = {
  title: "Sản phẩm Máy Giặt",
  description: "Sản phẩm Máy Giặt",
};

export default WashingMachinePage;
