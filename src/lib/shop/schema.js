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
  theme_color: z
    .string()
    .regex(/^#[0-9a-fA-F]{6}$/, "Must be a valid hex color like #f97316")
    .optional(),
  category: z.enum(["restaurant", "bakery", "grocery", "health", "fashion", "electronics", "services", "beauty", "home", "sports", "other"]).optional(),
  theme_name: z.enum(["classic", "minimal", "midnight", "cafe", "neon", "candy", "ocean", "luxury"]).optional(),
  layout_mode: z.enum(["grid", "list", "showcase"]).optional(),
  upi_id: z
    .string()
    .optional()
    .refine(
      (val) => {
        if (!val) return true;
        const v = val.trim();
        if (!v) return true;
        return /^[a-zA-Z0-9._-]{2,256}@[a-zA-Z0-9.-]{2,64}$/.test(v);
      },
      { message: "Use a valid UPI ID (example: name@bank)" },
    ),
  currency: z.string().min(1, "Currency is required"),
});
