import authOptions from "@/app/auth/AuthOptions";
import { prisma } from "@/prisma/client";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({}, { status: 401 });

  const { id } = await params;

  const body = await request.json();

  const order = await prisma.order.findUnique({
    where: { id: parseInt(id) },
    include: {
      orderItems: true,
    },
  });

  if (!order)
    return NextResponse.json({ error: "Invalid order" }, { status: 404 });

  const updateOrder = await prisma.$transaction(async (tx) => {
    const updatedOrder = await tx.order.update({
      where: { id: order.id },
      data: {
        status: body.status,
      },
    });

    if (body.status === "CANCELLED") {
      for (const orderItem of order.orderItems) {
        await tx.product.update({
          where: { id: orderItem.productId },
          data: { stock: { increment: orderItem.quantity } },
        });
      }
    }
    return updatedOrder;
  });

  return NextResponse.json(updateOrder);
}
