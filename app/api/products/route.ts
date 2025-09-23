import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/prisma/client";
import { createProductSchema } from "../../validationSchema";

export const CategoryEnum = z.enum([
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
