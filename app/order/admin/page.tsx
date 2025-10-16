import { Flex } from "@radix-ui/themes";
import { OrderQuery } from "./AdminOrderList";
import { prisma } from "@/prisma/client";
import Pagination from "@/app/components/Pagination";
import PageSizeSelect from "@/app/components/PageSizeSelect";
import AdminOrderAction from "./AdminOrderAction";
import { OrderStatus } from "@prisma/client";
import { Metadata } from "next";
import AdminOrderList from "./AdminOrderList";

interface Props {
  searchParams: OrderQuery;
}

const AdminOrderPage = async ({ searchParams }: Props) => {
  const resolvedSearchParams = await searchParams;

  const orderStatuses = Object.values(OrderStatus);

  const orderStatus = orderStatuses.includes(resolvedSearchParams.orderStatus)
    ? resolvedSearchParams.orderStatus
    : undefined;

  const where = orderStatus ? { status: orderStatus } : {};

  const page = parseInt(resolvedSearchParams.page) || 1;
  const pageSize = parseInt(resolvedSearchParams.pageSize) || 10;

  const orders = await prisma.order.findMany({
    where,
    include: {
      user: true,
      orderItems: {
        include: {
          product: {
            include: { images: true },
          },
        },
      },
    },
    skip: (page - 1) * pageSize,
    take: pageSize,
    orderBy: { createdAt: "desc" },
  });

  const orderCount = await prisma.order.count({ where });

  return (
    <Flex direction="column" gap="2">
      <AdminOrderAction />
      <AdminOrderList orders={orders} />
      <Flex gap="2">
        <Pagination
          pageSize={pageSize}
          currentPage={page}
          itemCount={orderCount}
        />
        <PageSizeSelect />
      </Flex>
    </Flex>
  );
};

export const metadata: Metadata = {
  title: "Quản Lý Đơn Hàng",
  description: "Quản Lý Đơn Hàng",
};

export default AdminOrderPage;
