import FadeInWhenVisible from "@/app/components/FadeInWhenVisible";
import ProductList from "@/app/components/ProductList";
import { prisma } from "@/prisma/client";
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
        <ProductList
          products={products}
          category="refrigerator"
          title="Tủ Lạnh"
        />
      </FadeInWhenVisible>
    </>
  );
};

export default RefrigeratorPage;
