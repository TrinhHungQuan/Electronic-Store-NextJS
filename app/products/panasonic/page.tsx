import FadeInWhenVisible from "@/app/components/FadeInWhenVisible";
import ProductList from "@/app/components/ProductList";
import { prisma } from "@/prisma/client";
import { Metadata } from "next";
import React from "react";

const PanasonicPage = async () => {
  const products = await prisma.product.findMany({
    where: {
      brand: "PANASONIC",
    },
    include: { images: true },
  });

  return (
    <>
      <FadeInWhenVisible>
        <ProductList products={products} title="Panasonic" />
      </FadeInWhenVisible>
    </>
  );
};

export const metadata: Metadata = {
  title: "Sản phẩm Panasonic",
  description: "Sản phẩm Panasonic",
};

export default PanasonicPage;
