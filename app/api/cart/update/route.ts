import authOptions from "@/app/auth/AuthOptions";
import { prisma } from "@/prisma/client";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

export async function PUT(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { productId, quantity } = await req.json();

  if (!productId || quantity < 1)
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
  });

  const cart = await prisma.cart.findUnique({
    where: {
      userId: user!.id,
    },
  });

  if (!cart)
    return NextResponse.json({ error: "Cart not found" }, { status: 404 });

  const updatedItem = await prisma.cartItem.updateMany({
    where: { cartId: cart.id, productId },
    data: { quantity },
  });

  return NextResponse.json(updatedItem);
}
