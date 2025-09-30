"use client";

import { Select } from "@radix-ui/themes";
import { useRouter, useSearchParams } from "next/navigation";
import React from "react";

// REFRIGERATOR
//   TV
//   WASHING_MACHINE
//   ELECTRONIC
//   RICE_COOKER
//   GAS_STOVE
//   BIKE
//   ELECTRIC_BIKE
//   WATER_FILTER
//   OTHER

const categories: { label: string; value: string }[] = [
  { label: "Tất cả", value: "ALL" },
  { label: "Tủ lạnh", value: "REFRIGERATOR" },
  { label: "Máy lạnh", value: "AIR_CONDITIONER" },
  { label: "TV", value: "TV" },
  { label: "Máy giặt", value: "WASHING_MACHINE" },
  { label: "Đồ điện tử", value: "ELECTRONIC" },
  { label: "Nồi cơm điện", value: "RICE_COOKER" },
  { label: "Bếp ga", value: "GAS_STOVE" },
  { label: "Xe đạp", value: "BIKE" },
  { label: "Xe đạp điện", value: "ELECTRIC_BIKE" },
  { label: "Máy lọc nước", value: "WATER_FILTER" },
  { label: "Khác", value: "OTHER" },
];

const ProductCategoryFilter = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  return (
    <Select.Root
      defaultValue={searchParams.get("category") || "ALL"}
      onValueChange={(category) => {
        const params = new URLSearchParams(searchParams.toString());
        if (category && category !== "ALL") {
          params.set("category", category);
        } else {
          params.delete("category");
        }
        const query = params.size ? "?" + params.toString() : "";
        router.push("/products/admin/list" + query);
      }}
    >
      <Select.Trigger placeholder="Filter by category..." />
      <Select.Content>
        {categories.map((category) => (
          <Select.Item key={category.value} value={category.value}>
            {category.label}
          </Select.Item>
        ))}
      </Select.Content>
    </Select.Root>
  );
};

export default ProductCategoryFilter;
