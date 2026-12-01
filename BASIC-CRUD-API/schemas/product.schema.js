import { z } from "zod";

export const createProductSchema = z.object({
  name: z.string().trim().min(1, "product name is required"),
  price: z.number().min(0, "Price must be at least 0"),
  quantity: z.number().int().min(0, "quantity must be at least 0"),
});

export const updateProductSchema = createProductSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "Provide at least one field to update",
  });
