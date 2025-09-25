import { prisma } from "@/prisma/client";
import { Button, Table } from "@radix-ui/themes";
import Image from "next/image";
import Link from "next/link";
import { FaImage } from "react-icons/fa";
import React from "react";

const formatPrice = (price: number) => {
  return new Intl.NumberFormat("vi-VN").format(price);
};

const ProductAdminPage = async () => {
  const products = await prisma.product.findMany();
  return (
    <div>
      <div className="mb-5">
        <Button>
          <Link href="/products/admin/new">New Product</Link>
        </Button>
      </div>
      <Table.Root variant="surface">
        <Table.Header>
          <Table.Row>
            <Table.ColumnHeaderCell></Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell>Sản Phẩm</Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="hidden md:table-cell">
              Giá
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell className="hidden md:table-cell">
              Phân Loại
            </Table.ColumnHeaderCell>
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
                {product.name}
                <div className="block md:hidden">
                  Giá: {formatPrice(product.price)} đồng
                </div>
              </Table.Cell>
              <Table.Cell className="hidden md:table-cell">
                {formatPrice(product.price)} đồng
              </Table.Cell>
              <Table.Cell className="hidden md:table-cell">
                {product.category}
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
    </div>
  );
};

export default ProductAdminPage;
