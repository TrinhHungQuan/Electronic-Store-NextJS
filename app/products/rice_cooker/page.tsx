import FadeInWhenVisible from "@/app/components/FadeInWhenVisible";
import ProductList from "@/app/components/ProductList";
import { prisma } from "@/prisma/client";
import { Metadata } from "next";
import React from "react";

const RiceCookerPage = async () => {
  const products = await prisma.product.findMany({
    where: {
      category: "RICE_COOKER",
    },
    include: { images: true },
  });
  return (
    <>
      <FadeInWhenVisible>
        <ProductList products={products} title="Nồi Cơm Điện" />
      </FadeInWhenVisible>
    </>
  );
};

export const metadata: Metadata = {
  title: "Sản phẩm Nồi Cơm Điện",
  description: "Sản phẩm Nồi Cơm Điện",
};

export default RiceCookerPage;
