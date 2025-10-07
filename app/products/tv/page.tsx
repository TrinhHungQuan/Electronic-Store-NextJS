import FadeInWhenVisible from "@/app/components/FadeInWhenVisible";
import ProductList from "@/app/components/ProductList";
import { prisma } from "@/prisma/client";
import { Metadata } from "next";
import React from "react";

const TVPage = async () => {
  const products = await prisma.product.findMany({
    where: {
      category: "TV",
    },
    include: {
      images: true,
    },
  });
  return (
    <>
      <FadeInWhenVisible>
        <ProductList products={products} title="TV" />
      </FadeInWhenVisible>
    </>
  );
};

export const metadata: Metadata = {
  title: "Sản phẩm TV",
  description: "Sản phẩm TV",
};

export default TVPage;
