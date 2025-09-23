"use client";

import { Button, TextArea, TextField } from "@radix-ui/themes";
import React, { useState } from "react";
import CategoriesSelect from "../../_components/CategoriesSelect";
import { Category } from "@prisma/client";

const NewProductPage = () => {
  const [category, setCategory] = useState<Category | null>(null);
  return (
    <div className="max-w-xl space-y-3">
      <p className="text-xl font-bold">Thêm Sản Phẩm Mới</p>
      <TextField.Root placeholder="Tên sản phẩm"></TextField.Root>
      <TextField.Root placeholder="Giá"></TextField.Root>
      <div>
        <CategoriesSelect category={category} onChange={setCategory} />
      </div>
      <TextArea placeholder="Mô tả" />
      <Button>Thêm Sản Phẩm</Button>
    </div>
  );
};

export default NewProductPage;
