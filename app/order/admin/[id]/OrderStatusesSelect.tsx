"use client";

import { OrderStatus } from "@prisma/client";
import { Select } from "@radix-ui/themes";
import React from "react";

interface Props {
  orderStatus: OrderStatus | null;
  onChange?: (orderStatus: OrderStatus) => void;
  paymentMethod?: string | null;
}

const orderStatuses: Record<OrderStatus, { label: string }> = {
  PENDING: { label: "Đang xử lý" },
  PAID: { label: "Đã thanh toán" },
  SHIPPED: { label: "Đã vận chuyển" },
  DELIVERED: { label: "Đã giao" },
  CANCELLED: { label: "Đã huỷ" },
};

const OrderStatusesSelect = ({
  orderStatus,
  onChange,
  paymentMethod,
}: Props) => {
  const changeOrderStatus = async (newOrderStatus: string) => {
    onChange?.(newOrderStatus as OrderStatus);
  };

  const filteredStatuses = Object.entries(orderStatuses).filter(([key]) => {
    if (paymentMethod === "COD" && key === "PAID") return false;
    return true;
  });

  return (
    <>
      <Select.Root
        value={(orderStatus ?? undefined) as string | undefined}
        onValueChange={changeOrderStatus}
      >
        <Select.Trigger placeholder="Trạng thái đơn hàng" className="w-full" />
        <Select.Content>
          <Select.Group>
            <Select.Label>Trạng thái đơn hàng</Select.Label>
            {filteredStatuses.map(([key, { label }]) => (
              <Select.Item key={key} value={key}>
                {label}
              </Select.Item>
            ))}
          </Select.Group>
        </Select.Content>
      </Select.Root>
    </>
  );
};

export default OrderStatusesSelect;
