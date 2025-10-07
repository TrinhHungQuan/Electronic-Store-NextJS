import { Button, Flex, Text } from "@radix-ui/themes";
import Link from "next/link";
import React from "react";
import ProductCategoryFilter from "./ProductCategoryFilter";
import ProductBrandFilter from "./ProductBrandFilter";

const ProductAction = () => {
  return (
    <Flex justify="between">
      <Flex gap="4">
        <Flex align="center" gap="1">
          <Text size="1" className="font-medium">
            Phân loại:
          </Text>
          <ProductCategoryFilter />
        </Flex>

        <Flex align="center" gap="1">
          <Text size="1" className="font-medium">
            Nhãn hiệu:
          </Text>
          <ProductBrandFilter />
        </Flex>
      </Flex>
      <Button>
        <Link href="/products/admin/new">Thêm Sản Phẩm</Link>
      </Button>
    </Flex>
  );
};

export default ProductAction;
