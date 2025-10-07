import React from "react";
import { Category } from "@prisma/client";
import { Select } from "@radix-ui/themes";

interface Props {
  category: Category | null;
  onChange?: (category: Category) => void;
}

const categories: Record<Category, { label: string }> = {
  REFRIGERATOR: { label: "Tủ lạnh" },
  AIR_CONDITIONER: { label: "Máy lạnh" },
  TV: { label: "TV" },
  WASHING_MACHINE: { label: "Máy giặt" },
  ELECTRONIC: { label: "Đồ điện tử" },
  RICE_COOKER: { label: "Nồi cơm điện" },
  GAS_STOVE: { label: "Bếp ga" },
  BIKE: { label: "Xe đạp" },
  ELECTRIC_BIKE: { label: "Xe đạp điện" },
  WATER_FILTER: { label: "Máy lọc nước" },
  FAN: { label: "Máy quạt" },
  OTHER: { label: "Khác" },
};

const CategoriesSelect = ({ category, onChange }: Props) => {
  const changeCategory = async (newCategory: string) => {
    onChange?.(newCategory as Category);
  };
  return (
    <>
      <Select.Root value={category ?? ""} onValueChange={changeCategory}>
        <Select.Trigger placeholder="Loại sản phẩm" className="w-full" />
        <Select.Content>
          <Select.Group>
            <Select.Label>Loại sản phẩm</Select.Label>
            {Object.entries(categories).map(([key, { label }]) => (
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

export default CategoriesSelect;
