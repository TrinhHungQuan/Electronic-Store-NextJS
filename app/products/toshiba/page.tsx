import FadeInWhenVisible from "@/app/components/FadeInWhenVisible";
import ProductList from "@/app/components/ProductList";
import { prisma } from "@/prisma/client";
import { Metadata } from "next";
import React from "react";

const ToshibaPage = async () => {
  const products = await prisma.product.findMany({
    where: {
      brand: "TOSHIBA",
    },
    include: { images: true },
  });

  return (
    <>
      <FadeInWhenVisible>
        <ProductList products={products} title="Toshiba" />
      </FadeInWhenVisible>
    </>
  );
};

export const metadata: Metadata = {
  title: "Sản phẩm Toshiba",
  description: "Sản phẩm Toshiba",
};

export default ToshibaPage;
