import { normalizeInstagramHandle } from "@/lib/instagram";
import * as z from "zod";

export const shopFormSchema = z.object({
  name: z.string().min(1, "Shop name is required"),
  slug: z
    .string()
    .min(1, "Slug is required")
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Invalid slug format"),
  address: z.string().optional(),
  phone: z.string().optional(),
  instagram_handle: z
    .string()
    .optional()
    .refine(
      (val) => {
        const n = normalizeInstagramHandle(val ?? "");
        return n === "" || /^[a-zA-Z0-9._]{1,30}$/.test(n);
      },
      {
        message:
          "Use a valid Instagram username (letters, numbers, . and _, max 30)",
      },
    ),
  description: z.string().optional(),
  currency: z.string().min(1, "Currency is required"),
});
