"use client";

import ProductBrandBadge from "@/app/components/ProductBrandBadge";
import ProductCategoryBadge from "@/app/components/ProductCategoryBadge";
import { Product, ProductImage } from "@prisma/client";
import { Card, Flex, Heading, Text } from "@radix-ui/themes";
import Image from "next/image";
import { useState } from "react";
import { FaImage } from "react-icons/fa";

const formatPrice = (price: number) => {
  return new Intl.NumberFormat("vi-VN").format(price);
};

type ProductWithImages = Product & { images: ProductImage[] };

const ProductDetails = ({ product }: { product: ProductWithImages }) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(
    product.images.length > 0 ? product.images[0].url : null
  );
  return (
    <Card>
      <Flex gap="4" className="flex-col md:flex-row">
        <div className="flex-1">
          {selectedImage ? (
            <div className="relative w-[400px] h-[400px] mb-5">
              <Image
                src={selectedImage}
                alt={product.name}
                fill
                className="object-contain rounded-md bg-white"
              />
            </div>
          ) : (
            <FaImage className="w-10 h-10 mb-5" />
          )}

          <Heading>{product.name}</Heading>

          <ProductCategoryBadge category={product.category} />

          <Flex my="2" align="center" gap="2">
            <Text className="font-bold">Nhãn Hiệu: </Text>
            <ProductBrandBadge brand={product.brand} />
          </Flex>

          <Flex className="my-2 gap-1 items-center">
            <Text className="font-bold">Giá: </Text>
            <Text>{formatPrice(product.price)} đồng</Text>
          </Flex>
          <Flex className="mb-2 gap-1 items-center">
            <Text className="font-bold">Kho:</Text>
            <Text>{product.stock}</Text>
          </Flex>
          <Text>{product.description}</Text>
        </div>

        <div className="flex md:w-40 flex-row items-center justify-center md:flex-col gap-2 overflow-x-auto md:overflow-y-auto max-h-[400px] md:max-h-none mt-4 md:mt-0">
          {product.images?.length ? (
            product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImage(img.url)}
                className={`border w-25 md:w-full h-25 rounded-md overflow-hidden flex items-center justify-center bg-white
          ${selectedImage === img.url ? "border-blue-400" : "border-gray-300"}`}
              >
                <div className="relative w-full h-full">
                  <Image
                    src={img.url}
                    alt={`Thumbnail ${idx + 1}`}
                    fill
                    className="object-contain"
                  />
                </div>
              </button>
            ))
          ) : (
            <Text className="text-gray-500"></Text>
          )}
        </div>
      </Flex>
    </Card>
  );
};

export default ProductDetails;
