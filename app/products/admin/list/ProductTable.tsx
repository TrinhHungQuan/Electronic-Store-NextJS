import ProductCategoryBadge from "@/app/components/ProductCategoryBadge";
import { ArrowDownIcon, ArrowUpIcon } from "@radix-ui/react-icons";
import { Table, Text } from "@radix-ui/themes";
import React from "react";
import { FaImage } from "react-icons/fa";
import NextLink from "next/link";
import Image from "next/image";
import { Brand, Category, Product, ProductImage } from "@prisma/client";
import Link from "@/app/components/Link";
import ProductBrandBadge from "@/app/components/ProductBrandBadge";

export interface ProductQuery {
  category: Category;
  brand: Brand;
  orderBy: keyof Product;
  direction: "asc" | "desc";
  pageSize: string;
  page: string;
}

type ProductWithImages = Product & { images: ProductImage[] };

interface Props {
  searchParams: ProductQuery;
  products: ProductWithImages[];
}

const ProductTable = async ({ searchParams, products }: Props) => {
  const resolvedSearchParams = await searchParams;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN").format(price);
  };

  return (
    <Table.Root variant="surface">
      <Table.Header>
        <Table.Row>
          <Table.ColumnHeaderCell></Table.ColumnHeaderCell>
          {columns.map((column) => {
            const isActive = column.value === resolvedSearchParams.orderBy;
            const direction =
              resolvedSearchParams.direction === "desc" ? "desc" : "asc";
            return (
              <Table.ColumnHeaderCell
                key={column.value}
                className={column.className}
              >
                <NextLink
                  href={{
                    query: {
                      ...resolvedSearchParams,
                      orderBy: column.value,
                      direction:
                        isActive && direction === "asc" ? "desc" : "asc",
                    },
                  }}
                >
                  {column.label}
                </NextLink>
                {isActive &&
                  (direction === "asc" ? (
                    <ArrowUpIcon className="inline" />
                  ) : (
                    <ArrowDownIcon className="inline" />
                  ))}
              </Table.ColumnHeaderCell>
            );
          })}
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {products.map((product) => (
          <Table.Row key={product.id}>
            <Table.Cell>
              {product.images && product.images.length > 0 ? (
                <Image
                  src={product.images[0].url}
                  alt={product.name}
                  width={50}
                  height={50}
                  className="object-contain"
                />
              ) : (
                <FaImage className="w-10 h-10" />
              )}
            </Table.Cell>
            <Table.Cell>
              <Link href={`/products/admin/${product.id}`}>{product.name}</Link>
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
            <Table.Cell className="hidden md:table-cell">
              <ProductBrandBadge brand={product.brand} />
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  );
};

const columns: { label: string; value: keyof Product; className?: string }[] = [
  { label: "Sản phẩm", value: "name" },
  { label: "Giá", value: "price", className: "hidden md:table-cell" },
  {
    label: "Phân loại",
    value: "category",
    className: "hidden md:table-cell",
  },
  {
    label: "Nhãn hiệu",
    value: "brand",
    className: "hidden md:table-cell",
  },
];

export const columnNames = columns.map((column) => column.value);

export default ProductTable;
