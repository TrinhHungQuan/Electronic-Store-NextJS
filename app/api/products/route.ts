import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/prisma/client";

const CategoryEnum = z.enum([
  "REFRIGERATOR",
  "TV",
  "WASHING_MACHINE",
  "ELECTRONIC",
  "RICE_COOKER",
  "GAS_STOVE",
  "BIKE",
  "ELECTRIC_BIKE",
  "WATER_FILTER",
  "OTHER",
]);

const createProductSchema = z.object({
  name: z.string().min(1, "Name is required").max(255, "Name too long"),
  description: z.string().min(1, "Description is required"),
  price: z.preprocess(
    (val) => Number(val),
    z.number().positive("Price must be greater than 0")
  ),
  stock: z
    .preprocess(
      (val) =>
        val === "" || val === null || val === undefined ? 0 : Number(val),
      z.number().int().min(0, "Stock must be 0 or more")
    )
    .optional(),
  category: CategoryEnum,
  imageUrl: z.preprocess(
    (val) => (val === "" ? undefined : val),
    z.string().url("Invalid image URL").optional()
  ),
});

export async function POST(request: NextRequest) {
  const body = await request.json();
  const validation = createProductSchema.safeParse(body);
  if (!validation.success) {
    return NextResponse.json(validation.error.format(), { status: 400 });
  }

  const newProduct = await prisma.product.create({
    data: {
      name: body.name,
      description: body.description,
      price: body.price,
      stock: body.stock,
      category: body.category,
      imageUrl: body.imageUrl ?? null,
    },
  });

  return NextResponse.json(newProduct, { status: 201 });
}
