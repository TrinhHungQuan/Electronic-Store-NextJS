import FadeInWhenVisible from "@/app/components/FadeInWhenVisible";
import ProductList from "@/app/components/ProductList";
import { prisma } from "@/prisma/client";
import { Metadata } from "next";
import React from "react";

const AirConditionerPage = async () => {
  const products = await prisma.product.findMany({
    where: {
      brand: "HITACHI",
    },
    include: { images: true },
  });

  return (
    <>
      <FadeInWhenVisible>
        <ProductList products={products} title="Hitachi" />
      </FadeInWhenVisible>
    </>
  );
};

export const metadata: Metadata = {
  title: "Sản phẩm Hitachi",
  description: "Sản phẩm Hitachi",
};

export default AirConditionerPage;
