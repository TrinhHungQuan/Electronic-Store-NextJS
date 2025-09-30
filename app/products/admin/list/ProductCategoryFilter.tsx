"use client";

import { Select } from "@radix-ui/themes";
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
  return (
    <Select.Root>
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
