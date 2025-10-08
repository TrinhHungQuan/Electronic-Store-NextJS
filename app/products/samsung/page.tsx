import FadeInWhenVisible from "@/app/components/FadeInWhenVisible";
import ProductList from "@/app/components/ProductList";
import { prisma } from "@/prisma/client";
import { Metadata } from "next";
import React from "react";

const SamsungPage = async () => {
  const products = await prisma.product.findMany({
    where: {
      brand: "SAMSUNG",
    },
    include: { images: true },
  });

  return (
    <>
      <FadeInWhenVisible>
        <ProductList products={products} title="Samsung" />
      </FadeInWhenVisible>
    </>
  );
};

export const metadata: Metadata = {
  title: "Sản phẩm Samsung",
  description: "Sản phẩm Samsung",
};

export default SamsungPage;
