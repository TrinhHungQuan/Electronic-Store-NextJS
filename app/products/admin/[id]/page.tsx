import ProductCategoryBadge from "@/app/components/ProductCategoryBadge";
import { prisma } from "@/prisma/client";
import { Card, Flex, Heading, Text } from "@radix-ui/themes";
import Image from "next/image";
import { notFound } from "next/navigation";
import React from "react";
import { FaImage } from "react-icons/fa";

interface Props {
  params: Promise<{ id: string }>;
}

const formatPrice = (price: number) => {
  return new Intl.NumberFormat("vi-VN").format(price);
};

const ProductAdminDetailPage = async ({ params }: Props) => {
  const { id } = await params;

  const product = await prisma.product.findUnique({
    where: { id: parseInt(id) },
  });

  if (!product) notFound();

  return (
    <div>
      <Card>
        {product.imageUrl ? (
          <Image
            src={product.imageUrl}
            alt={product.name}
            width={200}
            height={200}
            style={{ objectFit: "cover", borderRadius: "6px" }}
          />
        ) : (
          <FaImage className="w-10 h-10" />
        )}
        <Heading>{product.name}</Heading>
        <ProductCategoryBadge category={product.category} />
        <Flex className="my-2 gap-1 items-center">
          <Text className="font-bold">Giá: </Text>
          <Text>{formatPrice(product.price)} đồng</Text>
        </Flex>
        <Flex className="mb-2 gap-1 items-center">
          <Text className="font-bold">Kho:</Text>
          <Text>{product.stock}</Text>
        </Flex>
        <Text>{product.description}</Text>
      </Card>
    </div>
  );
};

export default ProductAdminDetailPage;
