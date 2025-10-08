import FadeInWhenVisible from "@/app/components/FadeInWhenVisible";
import ProductList from "@/app/components/ProductList";
import { prisma } from "@/prisma/client";
import { Metadata } from "next";
import React from "react";

const LGPage = async () => {
  const products = await prisma.product.findMany({
    where: {
      brand: "LG",
    },
    include: { images: true },
  });

  return (
    <>
      <FadeInWhenVisible>
        <ProductList products={products} title="LG" />
      </FadeInWhenVisible>
    </>
  );
};

export const metadata: Metadata = {
  title: "Sản phẩm LG",
  description: "Sản phẩm LG",
};

export default LGPage;
