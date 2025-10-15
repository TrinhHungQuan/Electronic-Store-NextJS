import React from "react";
import AdminOrderDetail from "./AdminOrderDetail";
import { prisma } from "@/prisma/client";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ id: string }>;
}

const AdminOrderDetailPage = async ({ params }: Props) => {
  const { id } = await params;

  const order = await prisma.order.findUnique({
    where: { id: parseInt(id) },
    include: {
      user: true,
      orderItems: {
        include: {
          product: {
            include: {
              images: true,
            },
          },
        },
      },
    },
  });

  if (!order) notFound();

  return <AdminOrderDetail order={order} />;
};

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const order = await prisma.order.findUnique({
    where: { id: parseInt(id) },
  });

  return {
    title: "Đơn hàng #" + order?.id + " (Admin)",
    desciption: "Đơn hàng #" + order?.id,
  };
}

export default AdminOrderDetailPage;
