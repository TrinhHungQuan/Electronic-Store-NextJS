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
  });

  if (!order)
    return NextResponse.json({ error: "Invalid order" }, { status: 404 });

  const updateOrder = await prisma.order.update({
    where: { id: order.id },
    data: {
      status: body.status,
    },
  });

  return NextResponse.json(updateOrder);
}
