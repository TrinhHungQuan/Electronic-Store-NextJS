import FadeInWhenVisible from "@/app/components/FadeInWhenVisible";
import ProductList from "@/app/components/ProductList";
import { prisma } from "@/prisma/client";
import React from "react";

const GasStovePage = async () => {
  const products = await prisma.product.findMany({
    where: { category: "GAS_STOVE" },
    include: { images: true },
  });

  return (
    <>
      <FadeInWhenVisible>
        <ProductList products={products} category="gas_stove" title="Bếp Ga" />
      </FadeInWhenVisible>
    </>
  );
};

export default GasStovePage;
