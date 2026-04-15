import {
  UtensilsCrossed,
  CakeSlice,
  ShoppingCart,
  Shirt,
  Cpu,
  Wrench,
  Sparkles,
  Sofa,
  Dumbbell,
  Stethoscope,
  Package,
} from "lucide-react";

export const SHOP_CATEGORIES = [
  { value: "restaurant", label: "Restaurant & Cafe", icon: UtensilsCrossed, color: "#EF4444" },
  { value: "bakery",     label: "Bakery & Desserts", icon: CakeSlice,       color: "#EC4899" },
  { value: "grocery",    label: "Grocery & Market",  icon: ShoppingCart,    color: "#22C55E" },
  { value: "health",     label: "Health & Clinic",   icon: Stethoscope,     color: "#06B6D4" },
  { value: "fashion",    label: "Fashion & Apparel", icon: Shirt,           color: "#8B5CF6" },
  { value: "electronics",label: "Electronics",       icon: Cpu,             color: "#3B82F6" },
  { value: "services",   label: "Services",          icon: Wrench,          color: "#F59E0B" },
  { value: "beauty",     label: "Beauty & Wellness", icon: Sparkles,        color: "#F472B6" },
  { value: "home",       label: "Home & Furniture",  icon: Sofa,            color: "#14B8A6" },
  { value: "sports",     label: "Sports & Fitness",  icon: Dumbbell,        color: "#6366F1" },
  { value: "other",      label: "Other",             icon: Package,         color: "#71717A" },
];

export const CATEGORY_MAP = Object.fromEntries(
  SHOP_CATEGORIES.map((c) => [c.value, c]),
);
