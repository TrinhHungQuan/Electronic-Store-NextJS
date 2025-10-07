import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/prisma/client";
import { productSchema } from "../../validationSchema";
import { getServerSession } from "next-auth";
import authOptions from "@/app/auth/AuthOptions";

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({}, { status: 401 });

  const body = await request.json();
  const validation = productSchema.safeParse(body);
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
      brand: body.brand,
      images: {
        create: body.images.map((url: string) => ({ url })),
      },
    },
  });

  return NextResponse.json(newProduct, { status: 201 });
}
