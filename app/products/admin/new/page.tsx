"use client";

import { Button, Callout, TextArea, TextField } from "@radix-ui/themes";
import React, { useState } from "react";
import CategoriesSelect from "../../_components/CategoriesSelect";
import { Category } from "@prisma/client";
import { useForm, Controller } from "react-hook-form";
import axios from "axios";
import { useRouter } from "next/navigation";

interface ProductForm {
  name: string;
  price: number;
  category: Category;
  description: string;
}

const NewProductPage = () => {
  const router = useRouter();
  const { register, control, handleSubmit, setValue } = useForm<ProductForm>();
  const [error, setError] = useState("");
  return (
    <div className="max-w-xl space-y-3">
      <p className="text-xl font-bold">Thêm Sản Phẩm Mới</p>

      {error && (
        <Callout.Root color="red" className="mb-5">
          <Callout.Text>{error}</Callout.Text>
        </Callout.Root>
      )}

      <form
        className="space-y-3"
        onSubmit={handleSubmit(async (data) => {
          try {
            await axios.post("/api/products", data);
            router.push("/products/admin");
          } catch (error) {
            setError("An unexpected error occurred.");
          }
        })}
      >
        <TextField.Root
          placeholder="Tên sản phẩm"
          {...register("name")}
        ></TextField.Root>
        <TextField.Root
          placeholder="Giá"
          {...register("price", { valueAsNumber: true })}
        ></TextField.Root>

        <div>
          <Controller
            name="category"
            control={control}
            render={({ field }) => (
              <CategoriesSelect
                category={(field.value as Category) ?? null}
                onChange={(val) => setValue("category", val)}
              />
            )}
          />
        </div>

        <TextArea placeholder="Mô tả" {...register("description")} />
        <Button>Thêm Sản Phẩm</Button>
      </form>
    </div>
  );
};

export default NewProductPage;
