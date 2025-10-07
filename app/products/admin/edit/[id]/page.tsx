import ProductForm from "@/app/products/_components/ProductForm";
import { prisma } from "@/prisma/client";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import React from "react";

interface Props {
  params: Promise<{ id: string }>;
}

const EditProductPage = async ({ params }: Props) => {
  const { id } = await params;
  const product = await prisma.product.findUnique({
    where: { id: parseInt(id) },
    include: { images: true },
  });

  if (!product) notFound();
  return <ProductForm title="Cập nhật sản phẩm" product={product} />;
};

export const metadata: Metadata = {
  title: "Cập nhật sản phẩm (Admin)",
  description: "Cập nhật sản phẩm (Admin)",
};

export default EditProductPage;
