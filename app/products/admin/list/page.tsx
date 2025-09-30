import Link from "@/app/components/Link";
import ProductCategoryBadge from "@/app/components/ProductCategoryBadge";
import { prisma } from "@/prisma/client";
import { Flex, Table } from "@radix-ui/themes";
import Image from "next/image";
import { FaImage } from "react-icons/fa";
import ProductAction from "./ProductAction";
import { Category, Product } from "@prisma/client";
import NextLink from "next/link";
import { ArrowUpIcon } from "@radix-ui/react-icons";
import Pagination from "@/app/components/Pagination";

const formatPrice = (price: number) => {
  return new Intl.NumberFormat("vi-VN").format(price);
};

interface Props {
  searchParams: {
    category: Category;
    orderBy: keyof Product;
    page: string;
  };
}

const ProductAdminPage = async ({ searchParams }: Props) => {
  const resolvedSearchParams = await searchParams;

  const columns: { label: string; value: keyof Product; className?: string }[] =
    [
      { label: "Sản phẩm", value: "name" },
      { label: "Giá", value: "price", className: "hidden md:table-cell" },
      {
        label: "Phân loại",
        value: "category",
        className: "hidden md:table-cell",
      },
    ];

  const categories = Object.values(Category);
  const category = categories.includes(resolvedSearchParams.category)
    ? resolvedSearchParams.category
    : undefined;
  const where = { category };

  const orderBy = columns
    .map((column) => column.value)
    .includes(resolvedSearchParams.orderBy)
    ? { [resolvedSearchParams.orderBy]: "asc" }
    : undefined;

  const page = parseInt(resolvedSearchParams.page) || 1;
  const pageSize = 10;

  const products = await prisma.product.findMany({
    where,
    orderBy,
    skip: (page - 1) * pageSize,
    take: pageSize,
  });

  const productCount = await prisma.product.count({ where });

  return (
    <Flex className="flex-col gap-2">
      <ProductAction />
      <Table.Root variant="surface">
        <Table.Header>
          <Table.Row>
            <Table.ColumnHeaderCell></Table.ColumnHeaderCell>
            {columns.map((column) => (
              <Table.ColumnHeaderCell
                key={column.value}
                className={column.className}
              >
                <NextLink
                  href={{
                    query: { ...resolvedSearchParams, orderBy: column.value },
                  }}
                >
                  {column.label}
                </NextLink>
                {column.value === resolvedSearchParams.orderBy && (
                  <ArrowUpIcon className="inline" />
                )}
              </Table.ColumnHeaderCell>
            ))}
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {products.map((product) => (
            <Table.Row key={product.id}>
              <Table.Cell>
                {product.imageUrl ? (
                  <Image
                    src={product.imageUrl}
                    alt={product.name}
                    width={50}
                    height={50}
                    style={{ objectFit: "cover", borderRadius: "6px" }}
                  />
                ) : (
                  <FaImage className="w-10 h-10" />
                )}
              </Table.Cell>
              <Table.Cell>
                <Link href={`/products/admin/${product.id}`}>
                  {product.name}
                </Link>
                <div className="flex flex-row gap-2 md:hidden">
                  Giá: {formatPrice(product.price)} đồng
                  <ProductCategoryBadge category={product.category} />
                </div>
              </Table.Cell>
              <Table.Cell className="hidden md:table-cell">
                {formatPrice(product.price)} đồng
              </Table.Cell>
              <Table.Cell className="hidden md:table-cell">
                <ProductCategoryBadge category={product.category} />
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
      <Pagination
        pageSize={pageSize}
        currentPage={page}
        itemCount={productCount}
      />
    </Flex>
  );
};

export default ProductAdminPage;
