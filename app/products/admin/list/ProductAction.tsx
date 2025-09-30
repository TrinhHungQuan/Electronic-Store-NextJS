import { Button, Flex } from "@radix-ui/themes";
import Link from "next/link";
import React from "react";
import ProductCategoryFilter from "./ProductCategoryFilter";

const ProductAction = () => {
  return (
    <Flex mb="5" justify="between">
      <ProductCategoryFilter />
      <Button>
        <Link href="/products/admin/new">Thêm Sản Phẩm</Link>
      </Button>
    </Flex>
  );
};

export default ProductAction;
