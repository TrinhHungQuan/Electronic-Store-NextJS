import { prisma } from "@/prisma/client";
import { notFound } from "next/navigation";
import OrderDetail from "./OrderDetail";

interface Props {
  params: Promise<{ id: string }>;
}

const OrderDetailPage = async ({ params }: Props) => {
  const { id } = await params;

  const order = await prisma.order.findUnique({
    where: { id: parseInt(id) },
    include: {
      orderItems: {
        include: {
          product: {
            include: { images: true },
          },
        },
      },
      user: true,
    },
  });

  if (!order) notFound();

  return <OrderDetail order={order} />;
};

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const order = await prisma.order.findUnique({
    where: { id: parseInt(id) },
  });

  return {
    title: "Đơn hàng #" + order?.id,
    desciption: "Đơn hàng #" + order?.id,
  };
}

export default OrderDetailPage;
