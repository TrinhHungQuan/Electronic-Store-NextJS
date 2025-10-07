import FadeInWhenVisible from "@/app/components/FadeInWhenVisible";
import ProductList from "@/app/components/ProductList";
import { prisma } from "@/prisma/client";
import { Metadata } from "next";
import React from "react";

const GasStovePage = async () => {
  const products = await prisma.product.findMany({
    where: { category: "GAS_STOVE" },
    include: { images: true },
  });

  return (
    <>
      <FadeInWhenVisible>
        <ProductList products={products} title="Bếp Ga" />
      </FadeInWhenVisible>
    </>
  );
};

export const metadata: Metadata = {
  title: "Sản phẩm Bếp Ga",
  description: "Sản phẩm Bếp Ga",
};

export default GasStovePage;
