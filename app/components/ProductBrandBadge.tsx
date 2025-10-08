import { Brand } from "@prisma/client";
import { Badge } from "@radix-ui/themes";
import React from "react";

interface Props {
  brand: Brand;
}

const brandMap: Record<
  Brand,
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
      | "amber"
      | "cyan"
      | "lime";
  }
> = {
  AQUA: { label: "Aqua", color: "red" },
  SAMSUNG: { label: "Samsung", color: "blue" },
  LG: { label: "LG", color: "purple" },
  TOSHIBA: { label: "Toshiba", color: "green" },
  PANASONIC: { label: "Panasonic", color: "yellow" },
  SUNHOUSE: { label: "Sunhouse", color: "pink" },
  SONY: { label: "Sony", color: "orange" },
  TCL: { label: "TCL", color: "tomato" },
  SANAKY: { label: "Sanaky", color: "amber" },
  DRACA: { label: "Draca", color: "gray" },
  SENKO: { label: "Senko", color: "cyan" },
  HITACHI: { label: "Hitachi", color: "lime" },
  OTHER_BRAND: { label: "Khác", color: "gray" },
};

const ProductBrandBadge = ({ brand }: Props) => {
  return (
    <Badge color={brandMap[brand].color} radius="medium">
      {brandMap[brand].label}
    </Badge>
  );
};

export default ProductBrandBadge;
