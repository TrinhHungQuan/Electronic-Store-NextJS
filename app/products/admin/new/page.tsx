"use client";

import ErrorMessage from "@/app/components/ErrorMessage";
import { createProductSchema } from "@/app/validationSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Category } from "@prisma/client";
import { Button, Callout, TextArea, TextField } from "@radix-ui/themes";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import CategoriesSelect from "../../_components/CategoriesSelect";
import Spinner from "@/app/components/Spinner";
import { CldImage, CldUploadWidget } from "next-cloudinary";

type ProductForm = z.infer<typeof createProductSchema>;

interface CloudinaryResult {
  public_id: string;
}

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
  const [isSubmitting, setSubmitting] = useState(false);
  const [publicId, setPublicId] = useState("");
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

  const onSubmit = handleSubmit(async (data) => {
    try {
      setSubmitting(true);
      await axios.post("/api/products", data);
      router.push("/products/admin");
    } catch (error) {
      setSubmitting(false);
      setError("An unexpected error occurred.");
      console.error(error);
    }
  });

  return (
    <div className="flex items-center justify-center">
      <div className="max-w-xl space-y-3 w-full">
        <p className="text-xl font-bold">Thêm Sản Phẩm Mới</p>

        {error && (
          <Callout.Root color="red" className="mb-5">
            <Callout.Text>{error}</Callout.Text>
          </Callout.Root>
        )}

        <form className="space-y-3" onSubmit={onSubmit}>
          <div className="space-y-3">
            {publicId && (
              <CldImage
                src={publicId}
                width={270}
                height={180}
                alt="A product photo"
              />
            )}
            <CldUploadWidget
              uploadPreset="asdcaxax"
              options={{
                sources: ["local"],
                multiple: false,
                maxFiles: 1,
              }}
              onSuccess={(result) => {
                const info = result.info as CloudinaryResult;
                setPublicId(info.public_id);
                const imageUrl = `https://res.cloudinary.com/${cloudName}/image/upload/${info.public_id}`;
                setValue("imageUrl", imageUrl);
              }}
            >
              {({ open }) => (
                <Button type="button" onClick={() => open()}>
                  Upload Image
                </Button>
              )}
            </CldUploadWidget>
          </div>
          <input type="hidden" {...register("imageUrl")} />
          {errors.imageUrl && (
            <div className="rounded-md bg-red-50 px-2 py-1">
              <ErrorMessage>{errors.imageUrl.message}</ErrorMessage>
            </div>
          )}

          <TextField.Root
            placeholder="Tên sản phẩm"
            {...register("name")}
          ></TextField.Root>
          {errors.name && (
            <div className="rounded-md bg-red-50 px-2 py-1">
              <ErrorMessage>{errors.name.message}</ErrorMessage>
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
              <ErrorMessage>{errors.price.message}</ErrorMessage>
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
                <ErrorMessage>{errors.category.message}</ErrorMessage>
              </div>
            )}
          </div>

          <TextArea placeholder="Mô tả" {...register("description")} />
          {errors.description && (
            <div className="rounded-md bg-red-50 px-2 py-1">
              <ErrorMessage>{errors.description.message}</ErrorMessage>
            </div>
          )}

          <Button disabled={isSubmitting}>
            Thêm Sản Phẩm {isSubmitting && <Spinner />}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default NewProductPage;
