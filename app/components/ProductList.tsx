import { Product, ProductImage } from "@prisma/client";
import { Box, Button, Card, Flex, Grid, Text } from "@radix-ui/themes";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FaImage } from "react-icons/fa";

type ProductWithImages = Product & { images: ProductImage[] };

interface Props {
  category: string;
  products: ProductWithImages[];
  title?: string;
}

const ProductList = ({ category, products, title }: Props) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN").format(price);
  };
  return (
    <>
      <Card className="p-4 rounded-xl">
        <Flex gap="4" direction="column">
          {title && (
            <Text size="3" className="font-medium">
              {title}
            </Text>
          )}
          <Grid
            className="grid gap-4"
            style={{
              gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            }}
          >
            {products.map((product) => (
              <Card
                asChild
                key={product.id}
                className="cursor-pointer flex items-center justify-center p-4 w-80 h-72 transition hover:shadow-lg"
              >
                <Link
                  href={`/products/${product.category.toLowerCase()}/${
                    product.id
                  }`}
                  className="w-full h-full flex items-center justify-center"
                >
                  <Flex
                    direction="column"
                    align="center"
                    justify="center"
                    className="gap-3 h-full p-2"
                  >
                    <Box className="flex-1 flex items-center justify-center">
                      {product.images && product.images.length > 0 ? (
                        <Image
                          src={product.images[0].url}
                          alt={product.name}
                          width={200}
                          height={200}
                          className="object-contain"
                        />
                      ) : (
                        <FaImage className="w-32 h-16" />
                      )}
                    </Box>

                    <Text size="3">{product.name}</Text>

                    <Text size="4" className="font-bold text-red-500">
                      {formatPrice(product.price)} đ
                    </Text>
                    <Button
                      variant="soft"
                      style={{ width: "100%", cursor: "pointer" }}
                      radius="medium"
                      color="grass"
                    >
                      <Text size="1">Mua Ngay</Text>
                    </Button>
                  </Flex>
                </Link>
              </Card>
            ))}
          </Grid>
        </Flex>
      </Card>
    </>
  );
};

export default ProductList;
