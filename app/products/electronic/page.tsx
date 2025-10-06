import FadeInWhenVisible from "@/app/components/FadeInWhenVisible";
import ProductList from "@/app/components/ProductList";
import { prisma } from "@/prisma/client";
import React from "react";

const ElectronicPage = async () => {
  const products = await prisma.product.findMany({
    where: { category: "ELECTRONIC" },
    include: { images: true },
  });

  return (
    <>
      <FadeInWhenVisible>
        <ProductList
          products={products}
          category="electronic"
          title="Đồ Điện Tử"
        />
      </FadeInWhenVisible>
    </>
  );
};

export default ElectronicPage;
