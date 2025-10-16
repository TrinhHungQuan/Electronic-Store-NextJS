import { prisma } from "@/prisma/client";
import { Brand, Category } from "@prisma/client";
import { Flex, Text } from "@radix-ui/themes";
import ProductAction from "./ProductAction";
import Pagination from "@/app/components/Pagination";
import ProductTable, { columnNames, ProductQuery } from "./ProductTable";
import PageSizeSelect from "@/app/components/PageSizeSelect";
import { Metadata } from "next";

interface Props {
  searchParams: ProductQuery;
}

const ProductAdminPage = async ({ searchParams }: Props) => {
  const resolvedSearchParams = await searchParams;

  const categories = Object.values(Category);
  const brands = Object.values(Brand);

  const category = categories.includes(resolvedSearchParams.category)
    ? resolvedSearchParams.category
    : undefined;
  const brand = brands.includes(resolvedSearchParams.brand)
    ? resolvedSearchParams.brand
    : undefined;

  const where = { category, brand };

  const orderBy =
    columnNames.includes(resolvedSearchParams.orderBy) &&
    (resolvedSearchParams.direction === "asc" ||
      resolvedSearchParams.direction === "desc")
      ? {
          [resolvedSearchParams.orderBy]: resolvedSearchParams.direction,
        }
      : undefined;

  const page = parseInt(resolvedSearchParams.page) || 1;
  const pageSize = parseInt(resolvedSearchParams.pageSize) || 10;

  const products = await prisma.product.findMany({
    where,
    orderBy,
    skip: (page - 1) * pageSize,
    take: pageSize,
    include: { images: true },
  });

  const productCount = await prisma.product.count({ where });

  return (
    <Flex className="flex-col gap-2">
      <Text size="5" weight="bold">
        Quản Lý Sản Phẩm
      </Text>
      <ProductAction />
      <ProductTable searchParams={resolvedSearchParams} products={products} />
      <Flex gap="2">
        <Pagination
          pageSize={pageSize}
          currentPage={page}
          itemCount={productCount}
        />
        <PageSizeSelect />
      </Flex>
    </Flex>
  );
};

export const metadata: Metadata = {
  title: "Danh sách sản phẩm (Admin)",
  description: "Danh sách sản phẩm (Admin)",
};

export default ProductAdminPage;
