import FadeInWhenVisible from "@/app/components/FadeInWhenVisible";
import ProductList from "@/app/components/ProductList";
import { prisma } from "@/prisma/client";
import React from "react";

const AirConditionerPage = async () => {
  const products = await prisma.product.findMany({
    where: {
      category: "AIR_CONDITIONER",
    },
    include: { images: true },
  });

  return (
    <>
      <FadeInWhenVisible>
        <ProductList
          products={products}
          category="air_conditioner"
          title="Máy Lạnh"
        />
      </FadeInWhenVisible>
    </>
  );
};

export default AirConditionerPage;
