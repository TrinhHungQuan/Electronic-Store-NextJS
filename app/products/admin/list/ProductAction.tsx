import { Button } from "@radix-ui/themes";
import Link from "next/link";
import React from "react";

const ProductAction = () => {
  return (
    <div className="mb-5">
      <Button>
        <Link href="/products/admin/new">Thêm Sản Phẩm</Link>
      </Button>
    </div>
  );
};

export default ProductAction;
