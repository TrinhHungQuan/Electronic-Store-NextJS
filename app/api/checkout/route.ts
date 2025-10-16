import authOptions from "@/app/auth/AuthOptions";
import { prisma } from "@/prisma/client";
import { error } from "console";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.email)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { fullname, address, phone, paymentMethod } = await req.json();

    if (!fullname || !address || !phone || !paymentMethod) {
      return NextResponse.json(
        { error: "Missing required checkout details" },
        { status: 400 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      include: {
        cart: {
          include: {
            items: {
              include: {
                product: {
                  include: {
                    images: true,
                  },
                },
              },
            },
          },
        },
      },
    });

    if (!user || !user.cart || user.cart.items.length === 0) {
      return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
    }

    const cart = user.cart;

    for (const item of cart.items) {
      if (item.product.stock < item.quantity) {
        return NextResponse.json(
          {
            error: `Sản phẩm "${item.product.name}" chỉ còn ${item.product.stock} trong kho.`,
          },
          { status: 400 }
        );
      }
    }

    const total = user.cart.items.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );

    const order = await prisma.$transaction(async (tx) => {
      const newOrder = await tx.order.create({
        data: {
          userId: user.id,
          fullname,
          address,
          phone,
          paymentMethod,
          total,
          status: "PENDING",
          orderItems: {
            create: cart.items.map((item) => ({
              productId: item.productId,
              quantity: item.quantity,
              price: item.product.price,
            })),
          },
        },
        include: {
          orderItems: true,
        },
      });

      for (const item of cart.items) {
        await tx.product.update({
          where: { id: item.productId },
          data: { stock: { decrement: item.quantity } },
        });
      }

      await tx.cartItem.deleteMany({
        where: { cartId: cart.id },
      });
      return newOrder;
    });

    return NextResponse.json({
      order,
    });
  } catch (error) {
    console.error("Checkout error: " + error);
    return NextResponse.json(
      {
        error: "Some thing wrong",
      },
      { status: 500 }
    );
  }
}
