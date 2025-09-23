"use client";

import { Button, Callout, Text, TextArea, TextField } from "@radix-ui/themes";
import React, { useState } from "react";
import CategoriesSelect from "../../_components/CategoriesSelect";
import { Category } from "@prisma/client";
import { useForm, Controller } from "react-hook-form";
import axios from "axios";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { createProductSchema } from "@/app/validationSchema";
import { z } from "zod";

type ProductForm = z.infer<typeof createProductSchema>;

const NewProductPage = () => {
  const router = useRouter();
  const {
    register,
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ProductForm>({
    resolver: zodResolver(createProductSchema),
  });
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
            console.error(error);
          }
        })}
      >
        <TextField.Root
          placeholder="Tên sản phẩm"
          {...register("name")}
        ></TextField.Root>
        {errors.name && (
          <div className="rounded-md bg-red-50 px-2 py-1">
            <Text color="red" size="2">
              {errors.name.message}
            </Text>
          </div>
        )}
        <TextField.Root
          placeholder="Giá"
          {...register("price", {
            required: "Price is required",
            valueAsNumber: true,
          })}
        ></TextField.Root>
        {errors.price && (
          <div className="rounded-md bg-red-50 px-2 py-1">
            <Text color="red" size="2">
              {errors.price.message}
            </Text>
          </div>
        )}

        <div className="space-y-3">
          <Controller
            name="category"
            control={control}
            rules={{ required: "Category is required" }}
            render={({ field }) => (
              <CategoriesSelect
                category={(field.value as Category) ?? null}
                onChange={(val) => setValue("category", val)}
              />
            )}
          />
          {errors.category && (
            <div className="rounded-md bg-red-50 px-2 py-1 mt-3">
              <Text color="red" size="2">
                {errors.category.message}
              </Text>
            </div>
          )}
        </div>

        <TextArea placeholder="Mô tả" {...register("description")} />
        {errors.description && (
          <div className="rounded-md bg-red-50 px-2 py-1">
            <Text color="red" size="2">
              {errors.description.message}
            </Text>
          </div>
        )}

        <Button>Thêm Sản Phẩm</Button>
      </form>
    </div>
  );
};

export default NewProductPage;
