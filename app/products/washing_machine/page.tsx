import FadeInWhenVisible from "@/app/components/FadeInWhenVisible";
import ProductList from "@/app/components/ProductList";
import { prisma } from "@/prisma/client";
import React from "react";

const WashingMachinePage = async () => {
  const products = await prisma.product.findMany({
    where: { category: "WASHING_MACHINE" },
    include: { images: true },
  });
  return (
    <>
      <FadeInWhenVisible>
        <ProductList
          products={products}
          category="washing_machine"
          title="Máy Giặt"
        />
      </FadeInWhenVisible>
    </>
  );
};

export default WashingMachinePage;
