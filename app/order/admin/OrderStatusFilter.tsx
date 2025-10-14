"use client";

import { Select } from "@radix-ui/themes";
import { useRouter, useSearchParams } from "next/navigation";
import React from "react";

const orderStatuses: { label: string; value: string }[] = [
  { label: "Tất cả", value: "ALL" },
  { label: "Đang xử lý", value: "PENDING" },
  { label: "Đã thanh toán", value: "PAID" },
  { label: "Đã vận chuyển", value: "SHIPPED" },
  { label: "Đã giao", value: "DELIVERED" },
  { label: "Đã huỷ", value: "CANCELLED" },
];

const OrderStatusFilter = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  return (
    <Select.Root
      defaultValue={searchParams.get("orderStatus") || "ALL"}
      onValueChange={(status) => {
        const params = new URLSearchParams(searchParams.toString());

        params.delete("page");

        if (status && status !== "ALL") {
          params.set("orderStatus", status);
        } else {
          params.delete("orderStatus");
        }
        const query = params.size ? "?" + params.toString() : "";
        router.push("/order/admin/" + query);
      }}
    >
      <Select.Trigger placeholder="Filter by status..." />
      <Select.Content>
        {orderStatuses.map((orderStatus) => (
          <Select.Item key={orderStatus.value} value={orderStatus.value}>
            {orderStatus.label}
          </Select.Item>
        ))}
      </Select.Content>
    </Select.Root>
  );
};

export default OrderStatusFilter;
