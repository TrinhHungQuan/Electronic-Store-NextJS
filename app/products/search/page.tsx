import FadeInWhenVisible from "@/app/components/FadeInWhenVisible";
import ProductList from "@/app/components/ProductList";
import { prisma } from "@/prisma/client";
import { Metadata } from "next";
import React from "react";

interface Props {
  searchParams: { query?: string };
}

const SearchPage = async ({ searchParams }: Props) => {
  const query = searchParams.query?.trim() || "";

  const products = await prisma.product.findMany({
    where: {
      name: {
        contains: query,
      },
    },
    include: { images: true },
  });
  return (
    <>
      <FadeInWhenVisible>
        <ProductList
          products={products}
          title={
            query
              ? `Kết quả tìm kiếm cho "${query}"`
              : "Vui long nhập từ khoá để tìm kiếm"
          }
        />
      </FadeInWhenVisible>
    </>
  );
};

export const metadata: Metadata = {
  title: "Tìm kiếm",
  description: "Tìm kiếm",
};

export default SearchPage;
