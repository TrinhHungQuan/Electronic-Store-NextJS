import { Category } from "@prisma/client";
import { Badge } from "@radix-ui/themes";
import React from "react";

interface Props {
  category: Category;
}

const categoryMap: Record<
  Category,
  {
    label: string;
    color:
      | "red"
      | "blue"
      | "purple"
      | "yellow"
      | "pink"
      | "green"
      | "orange"
      | "tomato"
      | "gray"
      | "amber";
  }
> = {
  REFRIGERATOR: { label: "Tủ lạnh", color: "red" },
  AIR_CONDITIONER: { label: "Máy lạnh", color: "gray" },
  TV: { label: "TV", color: "blue" },
  WASHING_MACHINE: { label: "Máy giặt", color: "purple" },
  ELECTRONIC: { label: "Đồ điện tử", color: "yellow" },
  RICE_COOKER: { label: "Nồi cơm điện", color: "pink" },
  GAS_STOVE: { label: "Bếp ga", color: "green" },
  BIKE: { label: "Xe đạp", color: "orange" },
  ELECTRIC_BIKE: { label: "Xe đạp điện", color: "tomato" },
  WATER_FILTER: { label: "Máy lọc nước", color: "gray" },
  FAN: { label: "Máy quạt", color: "purple" },
  OTHER: { label: "Khác", color: "amber" },
};

const ProductCategoryBadge = ({ category }: Props) => {
  return (
    <Badge color={categoryMap[category].color}>
      {categoryMap[category].label}
    </Badge>
  );
};

export default ProductCategoryBadge;
