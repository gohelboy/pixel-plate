import {
  BarChart3,
  DollarSign,
  FileText,
  LayoutGrid,
  Palette,
  QrCode,
  Search,
  Smartphone,
  Tag,
  Upload,
  Wand2,
} from "lucide-react";

export const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    icon: Upload,
    title: "Upload catalog",
    desc: "Snap a photo of a price list or catalog, or upload a PDF or image file.",
    color: "bg-blue-500",
  },
  {
    step: "02",
    icon: Wand2,
    title: "AI processing",
    desc: "Our AI identifies items, descriptions, and prices, then generates polished images.",
    color: "bg-purple-500",
  },
  {
    step: "03",
    icon: QrCode,
    title: "Launch & share",
    desc: "Get a unique QR code and share your visual catalog instantly.",
    color: "bg-orange-500",
  },
];

export const FEATURE_GRID_ITEMS = [
  {
    title: "Instant QR Codes",
    desc: "Generate branded QR codes for tables, counters & print materials.",
    icon: QrCode,
    className: "",
  },
  {
    title: "8 Theme Presets",
    desc: "Professional themes with curated fonts — Cafe, Neon, Luxury & more.",
    icon: Palette,
    className: "",
  },
  {
    title: "Business Categories",
    desc: "Tag your shop type — restaurants, clinics, salons, retail & more.",
    icon: Tag,
    className: "",
  },
  {
    title: "Analytics Dashboard",
    desc: "Track views, taps, searches & traffic sources in real time.",
    icon: BarChart3,
    className: "",
  },
  {
    title: "3 Layout Modes",
    desc: "Grid, List or Showcase — pick the perfect display for your catalog.",
    icon: LayoutGrid,
    className: "",
  },
  {
    title: "Smart Search",
    desc: "Customers find items instantly with built-in search & wishlists.",
    icon: Search,
    className: "",
  },
  {
    title: "Multi-Currency",
    desc: "Support for 20+ global currencies including INR, USD & EUR.",
    icon: DollarSign,
    className: "",
  },
  {
    title: "Mobile Optimized",
    desc: "Lightning-fast pages that look perfect on every device.",
    icon: Smartphone,
    className: "",
  },
];
