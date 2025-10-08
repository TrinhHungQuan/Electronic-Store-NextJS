import React from "react";
import { Brand } from "@prisma/client";
import { Select } from "@radix-ui/themes";

interface Props {
  brand: Brand | null;
  onChange?: (brand: Brand) => void;
}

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
  OTHER_BRAND: { label: "Khác" },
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
