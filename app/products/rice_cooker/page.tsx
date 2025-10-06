import FadeInWhenVisible from "@/app/components/FadeInWhenVisible";
import ProductList from "@/app/components/ProductList";
import { prisma } from "@/prisma/client";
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
        <ProductList
          products={products}
          category="rice_cooker"
          title="Nồi Cơm Điện"
        />
      </FadeInWhenVisible>
    </>
  );
};

export default RiceCookerPage;
