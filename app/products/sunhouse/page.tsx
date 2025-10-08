import FadeInWhenVisible from "@/app/components/FadeInWhenVisible";
import ProductList from "@/app/components/ProductList";
import { prisma } from "@/prisma/client";
import { Metadata } from "next";
import React from "react";

const SunhousePage = async () => {
  const products = await prisma.product.findMany({
    where: {
      brand: "SUNHOUSE",
    },
    include: { images: true },
  });

  return (
    <>
      <FadeInWhenVisible>
        <ProductList products={products} title="Sunhouse" />
      </FadeInWhenVisible>
    </>
  );
};

export const metadata: Metadata = {
  title: "Sản phẩm Sunhouse",
  description: "Sản phẩm Sunhouse",
};

export default SunhousePage;
