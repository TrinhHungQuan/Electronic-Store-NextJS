import AdminOrderPageClient from "./AdminOrderPageClient";
import { prisma } from "@/prisma/client";

const AdminOrderPage = async () => {
  const orders = await prisma.order.findMany({
    include: {
      orderItems: {
        include: {
          product: {
            include: { images: true },
          },
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return <AdminOrderPageClient orders={orders} />;
};

export default AdminOrderPage;
