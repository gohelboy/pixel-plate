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
    title: "Upload Menu",
    desc: "Simply snap a photo of your physical menu or upload a PDF/Image file.",
    color: "bg-blue-500",
  },
  {
    step: "02",
    icon: Wand2,
    title: "AI Processing",
    desc: "Our AI identifies items, descriptions, and prices, then generates stunning images.",
    color: "bg-purple-500",
  },
  {
    step: "03",
    icon: QrCode,
    title: "Launch & Share",
    desc: "Get your unique QR code and start showcasing your new visual menu instantly.",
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
    title: "Menu Management",
    desc: "Edit items and prices in real-time.",
    icon: FileText,
    className: "",
  },
];
