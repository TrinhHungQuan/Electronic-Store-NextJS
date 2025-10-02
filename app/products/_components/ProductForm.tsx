"use client";

import ErrorMessage from "@/app/components/ErrorMessage";
import Spinner from "@/app/components/Spinner";
import { productSchema } from "@/app/validationSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Product, ProductImage, Category } from "@prisma/client";
import { Button, Callout, TextArea, TextField } from "@radix-ui/themes";
import axios from "axios";
import { CldImage, CldUploadWidget } from "next-cloudinary";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import CategoriesSelect from "./CategoriesSelect";

type ProductFormData = z.infer<typeof productSchema>;
type ProductWithImages = Product & { images: ProductImage[] };

interface CloudinaryResult {
  public_id: string;
}

interface Props {
  title: string;
  product?: ProductWithImages;
}

const ProductForm = ({ title, product }: Props) => {
  const router = useRouter();
  const {
    register,
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
  });
  const [error, setError] = useState("");
  const [isSubmitting, setSubmitting] = useState(false);
  const [images, setImages] = useState<string[]>(
    product?.images?.map((i) => i.url) || []
  );
  // const [publicId, setPublicId] = useState<string>(
  //   product?.imageUrl
  //     ? product.imageUrl
  //         .split("/")
  //         .pop()
  //         ?.replace(/\.[^/.]+$/, "") || ""
  //     : ""
  // );

  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

  const onSubmit = handleSubmit(async (data) => {
    try {
      setSubmitting(true);
      if (product) await axios.patch("/api/products/" + product.id, data);
      else await axios.post("/api/products", data);
      router.push("/products/admin/list");
      router.refresh();
    } catch (error) {
      setSubmitting(false);
      setError("An unexpected error occurred.");
      console.error(error);
    }
  });

  return (
    <div className="flex items-center justify-center">
      <div className="max-w-xl space-y-3 w-full">
        <p className="text-xl font-bold">{title}</p>

        {error && (
          <Callout.Root color="red" className="mb-5">
            <Callout.Text>{error}</Callout.Text>
          </Callout.Root>
        )}

        <form className="space-y-3" onSubmit={onSubmit}>
          <div className="space-y-3">
            {/* {(publicId || product?.imageUrl) && (
              <CldImage
                src={(publicId || product?.imageUrl) as string}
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
                  {product?.imageUrl ? "Cập Nhật Ảnh" : "Thêm Ảnh"}
                </Button>
              )}
            </CldUploadWidget> */}
            <div className="flex gap-2 flex-wrap">
              {images.map((img, idx) => (
                <div key={idx} className="relative">
                  <CldImage
                    src={img} // now it's a full URL, works fine
                    width={150}
                    height={100}
                    alt="Product image"
                  />
                  <button
                    type="button"
                    className="absolute top-0 right-0 bg-red-600 text-white px-1 rounded"
                    onClick={() => {
                      const newArr = images.filter((_, i) => i !== idx);
                      setImages(newArr);
                      setValue("images", newArr, { shouldValidate: true });
                    }}
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
            <CldUploadWidget
              uploadPreset="asdcaxax"
              options={{
                sources: ["local"],
                multiple: true,
                maxFiles: 5,
              }}
              onSuccess={(result) => {
                const info = result.info as any; // CloudinaryResult
                const secureUrl = info.secure_url; // 👈 real URL

                setImages((prev) => {
                  const newArr = [...prev, secureUrl];
                  setValue("images", newArr, { shouldValidate: true });
                  return newArr;
                });
              }}
            >
              {({ open }) => (
                <Button type="button" onClick={() => open()}>
                  {product ? "Cập Nhật Ảnh" : "Thêm Ảnh"}
                </Button>
              )}
            </CldUploadWidget>
          </div>

          {/* <input
            type="hidden"
            {...register("imageUrl")}
            defaultValue={product?.imageUrl ?? ""}
          />
          {errors.imageUrl && (
            <div className="rounded-md bg-red-50 px-2 py-1">
              <ErrorMessage>{errors.imageUrl.message}</ErrorMessage>
            </div>
          )} */}

          <input type="hidden" {...register("images")} value={images} />
          {errors.images && (
            <div className="rounded-md bg-red-50 px-2 py-1">
              {" "}
              <ErrorMessage>
                {errors.images.message as string}
              </ErrorMessage>{" "}
            </div>
          )}

          <TextField.Root
            placeholder="Tên sản phẩm"
            defaultValue={product?.name}
            {...register("name")}
          ></TextField.Root>
          {errors.name && (
            <div className="rounded-md bg-red-50 px-2 py-1">
              <ErrorMessage>{errors.name.message}</ErrorMessage>
            </div>
          )}

          <TextField.Root
            placeholder="Giá"
            defaultValue={product?.price}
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
              defaultValue={product?.category}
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

          <TextArea
            placeholder="Mô tả"
            defaultValue={product?.description}
            {...register("description")}
          />
          {errors.description && (
            <div className="rounded-md bg-red-50 px-2 py-1">
              <ErrorMessage>{errors.description.message}</ErrorMessage>
            </div>
          )}

          <Button disabled={isSubmitting}>
            {product ? "Cập Nhật Sản Phẩm" : "Thêm Sản Phẩm"}{" "}
            {isSubmitting && <Spinner />}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default ProductForm;
