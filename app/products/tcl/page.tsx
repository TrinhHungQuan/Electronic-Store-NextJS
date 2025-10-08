import FadeInWhenVisible from "@/app/components/FadeInWhenVisible";
import ProductList from "@/app/components/ProductList";
import { prisma } from "@/prisma/client";
import { Metadata } from "next";
import React from "react";

const TCLPage = async () => {
  const products = await prisma.product.findMany({
    where: {
      brand: "TCL",
    },
    include: { images: true },
  });

  return (
    <>
      <FadeInWhenVisible>
        <ProductList products={products} title="TCL" />
      </FadeInWhenVisible>
    </>
  );
};

export const metadata: Metadata = {
  title: "Sản phẩm TCL",
  description: "Sản phẩm TCL",
};

export default TCLPage;
