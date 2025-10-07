import FadeInWhenVisible from "@/app/components/FadeInWhenVisible";
import ProductList from "@/app/components/ProductList";
import { prisma } from "@/prisma/client";
import React from "react";

const FanPage = async () => {
  const products = await prisma.product.findMany({
    where: { category: "FAN" },
    include: { images: true },
  });

  return (
    <>
      <FadeInWhenVisible>
        <ProductList products={products} category="fan" title="Máy Quạt" />
      </FadeInWhenVisible>
    </>
  );
};

export default FanPage;
