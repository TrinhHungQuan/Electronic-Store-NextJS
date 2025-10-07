import React from "react";
import { Brand } from "@prisma/client";
import { Select } from "@radix-ui/themes";

interface Props {
  brand: Brand | null;
  onChange?: (brand: Brand) => void;
}

// AQUA: { label: "Aqua", color: "red" },
//   SAMSUNG: { label: "Samsung", color: "blue" },
//   LG: { label: "LG", color: "purple" },
//   TOSHIBA: { label: "Toshiba", color: "green" },
//   PANASONIC: { label: "Panasonic", color: "yellow" },
//   SUNHOUSE: { label: "Sunhouse", color: "pink" },
//   SONY: { label: "Sony", color: "orange" },
//   TCL: { label: "TCL", color: "tomato" },
//   SANAKY: { label: "Sanaky", color: "amber" },
//   DRACA: { label: "Draca", color: "gray" },
//   SENKO: { label: "Senko", color: "cyan" },
//   HITACHI: { label: "Hitachi", color: "lime" },
//   OTHER: { label: "Other", color: "gray" },

const brands: Record<Brand, { label: string }> = {
  AQUA: { label: "Aqua" },
  SAMSUNG: { label: "Samsung" },
  LG: { label: "LG" },
  TOSHIBA: { label: "Toshiba" },
  PANASONIC: { label: "Panasonic" },
  SUNHOUSE: { label: "Sunhouse" },
  SONY: { label: "Sony" },
  TCL: { label: "TCL" },
  SANAKY: { label: "Sanaky" },
  DRACA: { label: "Draca" },
  SENKO: { label: "Senko" },
  HITACHI: { label: "Hitachi" },
  OTHER: { label: "Khác" },
};

const BrandsSelect = ({ brand, onChange }: Props) => {
  const changeBrand = async (newBrand: string) => {
    onChange?.(newBrand as Brand);
  };
  return (
    <>
      <Select.Root value={brand ?? ""} onValueChange={changeBrand}>
        <Select.Trigger placeholder="Nhãn hiệu" className="w-full" />
        <Select.Content>
          <Select.Group>
            <Select.Label>Nhãn hiệu</Select.Label>
            {Object.entries(brands).map(([key, { label }]) => (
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

export default BrandsSelect;
