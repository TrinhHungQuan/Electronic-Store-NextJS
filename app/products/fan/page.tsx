import FadeInWhenVisible from "@/app/components/FadeInWhenVisible";
import ProductList from "@/app/components/ProductList";
import { prisma } from "@/prisma/client";
import { Metadata } from "next";
import React from "react";

const FanPage = async () => {
  const products = await prisma.product.findMany({
    where: { category: "FAN" },
    include: { images: true },
  });

  return (
    <>
      <FadeInWhenVisible>
        <ProductList products={products} title="Máy Quạt" />
      </FadeInWhenVisible>
    </>
  );
};

export const metadata: Metadata = {
  title: "Sản phẩm Máy Quạt",
  description: "Sản phẩm Máy Quạt",
};

export default FanPage;
