import FadeInWhenVisible from "@/app/components/FadeInWhenVisible";
import ProductList from "@/app/components/ProductList";
import { prisma } from "@/prisma/client";
import React from "react";

const WaterFilterPage = async () => {
  const products = await prisma.product.findMany({
    where: {
      category: "WATER_FILTER",
    },
    include: { images: true },
  });
  return (
    <>
      <FadeInWhenVisible>
        <ProductList
          products={products}
          category="water_filter"
          title="Máy Lọc Nước"
        />
      </FadeInWhenVisible>
    </>
  );
};

export default WaterFilterPage;
