import { prisma } from "@/prisma/client";
import { notFound } from "next/navigation";
import React from "react";
import MainProductDetails from "../../_components/MainProductDetails";
import ProductList from "@/app/components/ProductList";
import { Flex } from "@radix-ui/themes";
import FadeInWhenVisible from "@/app/components/FadeInWhenVisible";

interface Props {
  params: Promise<{ id: string }>;
}

const WashingMachineDetailPage = async ({ params }: Props) => {
  const { id } = await params;

  const product = await prisma.product.findUnique({
    where: { id: parseInt(id) },
    include: { images: true },
  });

  const products = await prisma.product.findMany({
    where: {
      category: "WASHING_MACHINE",
      NOT: {
        id: parseInt(id),
      },
    },
    include: { images: true },
    take: 4,
  });

  if (!product) notFound();

  return (
    <>
      <Flex direction="column" gap="5">
        <FadeInWhenVisible>
          <MainProductDetails
            product={product}
            category="Máy Giặt"
            brand={product.brand}
            // categoryHref="/products/washing_machine"
            // brandHref=""
          />
        </FadeInWhenVisible>
        <FadeInWhenVisible>
          <ProductList products={products} title="Sản phẩm tương tự" />
        </FadeInWhenVisible>
      </Flex>
    </>
  );
};

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const product = await prisma.product.findUnique({
    where: { id: parseInt(id) },
  });

  return {
    title: product?.name,
    desciption: "Details of issue " + product?.name,
  };
}

export default WashingMachineDetailPage;
