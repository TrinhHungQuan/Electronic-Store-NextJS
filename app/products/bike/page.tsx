import FadeInWhenVisible from "@/app/components/FadeInWhenVisible";
import ProductList from "@/app/components/ProductList";
import { prisma } from "@/prisma/client";
import { Metadata } from "next";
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
        <ProductList products={products} title="Xe Đạp" />
      </FadeInWhenVisible>
    </>
  );
};

export const metadata: Metadata = {
  title: "Sản phẩm Xe Đạp",
  description: "Sản phẩm Xe Đạp",
};

export default BikePage;
