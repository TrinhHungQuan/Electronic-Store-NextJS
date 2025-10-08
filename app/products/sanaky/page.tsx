import FadeInWhenVisible from "@/app/components/FadeInWhenVisible";
import ProductList from "@/app/components/ProductList";
import { prisma } from "@/prisma/client";
import { Metadata } from "next";
import React from "react";

const AirConditionerPage = async () => {
  const products = await prisma.product.findMany({
    where: {
      brand: "SANAKY",
    },
    include: { images: true },
  });

  return (
    <>
      <FadeInWhenVisible>
        <ProductList products={products} title="Sanaky" />
      </FadeInWhenVisible>
    </>
  );
};

export const metadata: Metadata = {
  title: "Sản phẩm Sanaky",
  description: "Sản phẩm Sanaky",
};

export default AirConditionerPage;
