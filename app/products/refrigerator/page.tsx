import FadeInWhenVisible from "@/app/components/FadeInWhenVisible";
import ProductList from "@/app/components/ProductList";
import { prisma } from "@/prisma/client";
import { Metadata } from "next";
import React from "react";

const RefrigeratorPage = async () => {
  const products = await prisma.product.findMany({
    where: {
      category: "REFRIGERATOR",
    },
    include: { images: true },
  });
  return (
    <>
      <FadeInWhenVisible>
        <ProductList products={products} title="Tủ Lạnh" />
      </FadeInWhenVisible>
    </>
  );
};

export const metadata: Metadata = {
  title: "Sản phẩm Tủ Lạnh",
  description: "Sản phẩm Tủ Lạnh",
};

export default RefrigeratorPage;
