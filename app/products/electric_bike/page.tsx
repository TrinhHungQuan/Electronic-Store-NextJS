import FadeInWhenVisible from "@/app/components/FadeInWhenVisible";
import ProductList from "@/app/components/ProductList";
import { prisma } from "@/prisma/client";
import React from "react";

const ElectricBikePage = async () => {
  const products = await prisma.product.findMany({
    where: { category: "ELECTRIC_BIKE" },
    include: { images: true },
  });

  return (
    <>
      <FadeInWhenVisible>
        <ProductList
          products={products}
          category="electric_bike"
          title="Xe Đạp Điện"
        />
      </FadeInWhenVisible>
    </>
  );
};

export default ElectricBikePage;
