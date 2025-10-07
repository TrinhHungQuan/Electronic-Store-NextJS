import FadeInWhenVisible from "@/app/components/FadeInWhenVisible";
import ProductList from "@/app/components/ProductList";
import { prisma } from "@/prisma/client";
import { Metadata } from "next";
import React from "react";

const OtherPage = async () => {
  const products = await prisma.product.findMany({
    where: { category: "OTHER" },
    include: { images: true },
  });

  return (
    <>
      <FadeInWhenVisible>
        <ProductList products={products} title="Khác" />
      </FadeInWhenVisible>
    </>
  );
};

export const metadata: Metadata = {
  title: "Sản Phẩm Khác",
  description: "Sản Phẩm Khác",
};

export default OtherPage;
