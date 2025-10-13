import { OrderStatus } from "@prisma/client";
import { Badge } from "@radix-ui/themes";
import React from "react";

interface Props {
  orderStatus: OrderStatus;
}

const orderStatusMap: Record<
  OrderStatus,
  {
    label: string;
    color: "red" | "blue" | "yellow" | "gray" | "green";
  }
> = {
  PENDING: { label: "Đang xử lý", color: "gray" },
  PAID: { label: "Đã thanh toán", color: "blue" },
  SHIPPED: { label: "Đã vận chuyển", color: "yellow" },
  DELIVERED: { label: "Đã giao", color: "green" },
  CANCELLED: { label: "Đã huỷ", color: "red" },
};

const OrderStatusBadge = ({ orderStatus }: Props) => {
  return (
    <Badge color={orderStatusMap[orderStatus].color}>
      {orderStatusMap[orderStatus].label}
    </Badge>
  );
};

export default OrderStatusBadge;
