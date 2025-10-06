import FadeInWhenVisible from "@/app/components/FadeInWhenVisible";
import ProductList from "@/app/components/ProductList";
import { prisma } from "@/prisma/client";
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
        <ProductList products={products} category="tv" title="TV" />
      </FadeInWhenVisible>
    </>
  );
};

export default TVPage;
