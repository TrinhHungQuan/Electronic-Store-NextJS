import { z } from "zod";

export const CategoryEnum = z.enum([
  "REFRIGERATOR",
  "TV",
  "WASHING_MACHINE",
  "ELECTRONIC",
  "RICE_COOKER",
  "GAS_STOVE",
  "BIKE",
  "ELECTRIC_BIKE",
  "WATER_FILTER",
  "OTHER",
]);
