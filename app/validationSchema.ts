import { z } from "zod";
import { CategoryEnum } from "./api/products/route";

export const createProductSchema = z.object({
  name: z.string().min(1, "Name is required").max(255, "Name too long"),
  description: z.string().min(1, "Description is required"),
  price: z.preprocess(
    (val) => {
      if (val === "" || val === null || val === undefined) return undefined;
      return Number(val);
    },
    z
      .number({
        required_error: "Price is required",
        invalid_type_error: "Price must be a number",
      })
      .positive("Price must be greater than 0")
  ),
  stock: z
    .preprocess(
      (val) =>
        val === "" || val === null || val === undefined ? 0 : Number(val),
      z.number().int().min(0, "Stock must be 0 or more")
    )
    .optional(),
  category: CategoryEnum.refine((val) => val !== undefined && val !== null, {
    message: "Category is required",
  }),
  imageUrl: z.preprocess(
    (val) => (val === "" ? undefined : val),
    z.string().url("Invalid image URL").optional()
  ),
});
