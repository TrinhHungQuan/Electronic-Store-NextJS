import { prisma } from "@/prisma/client";
import { notFound } from "next/navigation";
import React from "react";

interface Props {
  params: Promise<{ id: string }>;
}

const ProductAdminDetailPage = async ({ params }: Props) => {
  const { id } = await params;

  const product = await prisma.product.findUnique({
    where: { id: parseInt(id) },
  });

  if (!product) notFound();

  return (
    <div>
      <p>{product.name}</p>
      <p>{product.price}</p>
      <p>{product.description}</p>
      <p>{product.category}</p>
    </div>
  );
};

export default ProductAdminDetailPage;
