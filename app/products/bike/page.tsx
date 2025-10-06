import FadeInWhenVisible from "@/app/components/FadeInWhenVisible";
import ProductList from "@/app/components/ProductList";
import { prisma } from "@/prisma/client";
import React from "react";

const BikePage = async () => {
  const products = await prisma.product.findMany({
    where: {
      category: "BIKE",
    },
    include: { images: true },
  });
  return (
    <>
      <FadeInWhenVisible>
        <ProductList products={products} category="bike" title="Xe Đạp" />
      </FadeInWhenVisible>
    </>
  );
};

export default BikePage;
