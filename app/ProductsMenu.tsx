"use client";

import { Product, ProductImage } from "@prisma/client";
import { Box, Button, Card, Flex, Grid, Text } from "@radix-ui/themes";
import Image from "next/image";
import Link from "next/link";
import { FaImage } from "react-icons/fa";
import { FaChevronRight } from "react-icons/fa";

type ProductWithImages = Product & { images: ProductImage[] };

interface Props {
  title: string;
  href: string;
  category: string;
  products: ProductWithImages[];
}

const ProductsMenu = ({ title, href, category, products }: Props) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN").format(price);
  };

  return (
    <>
      <Flex gap="1" direction="column">
        <Text className="text-lg font-bold">{title}</Text>
        <Card className="p-4 rounded-xl">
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
                  href={`/products/${category}/${product.id}`}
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
          <Flex align="end" justify="end" mt="3">
            <Link href={href}>
              <Text className="text-blue-500 hover:underline font-medium items-center">
                Xem Thêm Sản Phẩm{" "}
                <FaChevronRight className="inline w-2 items-center" />
              </Text>
            </Link>
          </Flex>
        </Card>
      </Flex>
    </>
  );
};

export default ProductsMenu;
