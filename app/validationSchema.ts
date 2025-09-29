import { z } from "zod";
import { CategoryEnum } from "./constants";

export const productSchema = z.object({
  name: z.string().min(1, "Name is required").max(255, "Name too long"),
  description: z.string().min(1, "Description is required"),
  price: z.preprocess(
    (val) => Number(val),
    z.number().positive("Price must be greater than 0")
  ),
  stock: z
    .preprocess(
      (val) =>
        val === "" || val === null || val === undefined ? 0 : Number(val),
      z.number().int().min(0, "Stock must be 0 or more")
    )
    .optional(),
  category: CategoryEnum,
  imageUrl: z.preprocess(
    (val) => (val === "" ? undefined : val),
    z.string().url("Invalid image URL").optional()
  ),
});

export const registerSchema = z
  .object({
    name: z.string().min(1, "Name is required"),
    email: z.string().email("Invalid email"),
    password: z.string().min(5, "Password must be at least 5 characters"),
    confirmPassword: z.string().min(5, "Confirm password is required."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type RegisterFormData = z.infer<typeof registerSchema>;
