"use client";

import { Select } from "@radix-ui/themes";
import { useRouter, useSearchParams } from "next/navigation";
import React from "react";

// "AQUA",
//   "SAMSUNG",
//   "LG",
//   "TOSHIBA",
//   "PANASONIC",
//   "SUNHOUSE",
//   "SONY",
//   "TCL",
//   "SANAKY",
//   "DRACA",
//   "SENKO",
//   "HITACHI",
//   "OTHER",

const brands: { label: string; value: string }[] = [
  { label: "Tất cả", value: "ALL" },
  { label: "Aqua", value: "AQUA" },
  { label: "Samsung", value: "SAMSUNG" },
  { label: "LG", value: "LG" },
  { label: "Toshiba", value: "TOSHIBA" },
  { label: "Panasonic", value: "PANASONIC" },
  { label: "Sunhouse", value: "SUNHOUSE" },
  { label: "Sony", value: "SONY" },
  { label: "TCL", value: "TCL" },
  { label: "Sanaky", value: "SANAKY" },
  { label: "Draca", value: "DRACA" },
  { label: "Senko", value: "SENKO" },
  { label: "Hitachi", value: "HITACHI" },
  { label: "Khác", value: "OTHER" },
];

const ProductBrandFilter = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  return (
    <Select.Root
      defaultValue={searchParams.get("brand") || "ALL"}
      onValueChange={(category) => {
        const params = new URLSearchParams(searchParams.toString());

        params.delete("page");

        if (category && category !== "ALL") {
          params.set("brand", category);
        } else {
          params.delete("brand");
        }
        const query = params.size ? "?" + params.toString() : "";
        router.push("/products/admin/list" + query);
      }}
    >
      <Select.Trigger placeholder="Filter by brand..." />
      <Select.Content>
        {brands.map((brand) => (
          <Select.Item key={brand.value} value={brand.value}>
            {brand.label}
          </Select.Item>
        ))}
      </Select.Content>
    </Select.Root>
  );
};

export default ProductBrandFilter;
