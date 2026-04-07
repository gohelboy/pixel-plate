import {
  DollarSign,
  FileText,
  QrCode,
  Smartphone,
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
    desc: "Generate branded QR codes instantly.",
    icon: QrCode,
    className: "",
  },
  {
    title: "Mobile Optimized",
    desc: "Looks perfect on every phone.",
    icon: Smartphone,
    className: "",
  },
  {
    title: "Multi-Currency",
    desc: "Support for 20+ global currencies.",
    icon: DollarSign,
    className: "",
  },
  {
    title: "Catalog management",
    desc: "Edit items and prices in real time.",
    icon: FileText,
    className: "",
  },
];
