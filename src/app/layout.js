import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "Digithela - Visual Menu Platform",
    template: "%s | Digithela",
  },
  description:
    "Transform your menu into a visual experience with AI-generated food images. Create beautiful, mobile-friendly digital menus in minutes.",
  keywords: [
    "Digithela",
    "digital menu",
    "QR code menu",
    "restaurant menu",
    "AI food images",
    "visual menu",
    "contactless menu",
  ],
  authors: [{ name: "Digithela" }],
  creator: "Digithela",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || "https://digithela.vercel.app",
  ),
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
    shortcut: "/favicon.ico",
  },
  appleWebApp: {
    title: "Digithela",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: "Digithela - Visual Menu Platform",
    description:
      "Transform your menu into a visual experience with AI-generated food images.",
    siteName: "Digithela",
    images: [
      {
        url: "/android-chrome-512x512.png",
        width: 512,
        height: 512,
        alt: "Digithela",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digithela - Visual Menu Platform",
    description:
      "Transform your menu into a visual experience with AI-generated food images.",
    creator: "@digithela",
    images: ["/android-chrome-512x512.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
