import FadeInWhenVisible from "@/app/components/FadeInWhenVisible";
import ProductList from "@/app/components/ProductList";
import { prisma } from "@/prisma/client";
import React from "react";

const OtherPage = async () => {
  const products = await prisma.product.findMany({
    where: { category: "OTHER" },
    include: { images: true },
  });

  return (
    <>
      <FadeInWhenVisible>
        <ProductList products={products} category="other" title="Khác" />
      </FadeInWhenVisible>
    </>
  );
};

export default OtherPage;
