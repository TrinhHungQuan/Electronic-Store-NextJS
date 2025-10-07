import FadeInWhenVisible from "@/app/components/FadeInWhenVisible";
import ProductList from "@/app/components/ProductList";
import { prisma } from "@/prisma/client";
import { Metadata } from "next";
import React from "react";

const ElectronicPage = async () => {
  const products = await prisma.product.findMany({
    where: { category: "ELECTRONIC" },
    include: { images: true },
  });

  return (
    <>
      <FadeInWhenVisible>
        <ProductList products={products} title="Đồ Điện Tử" />
      </FadeInWhenVisible>
    </>
  );
};

export const metadata: Metadata = {
  title: "Sản phẩm Đồ Điện Tử",
  description: "Sản phẩm Đồ Điện Tử",
};

export default ElectronicPage;
