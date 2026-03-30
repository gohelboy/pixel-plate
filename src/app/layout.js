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
    default: "pexelplate - Visual Menu Platform",
    template: "%s | pexelplate",
  },
  description:
    "Transform your menu into a visual experience with AI-generated food images. Create beautiful, mobile-friendly digital menus in minutes.",
  keywords: [
    "digital menu",
    "QR code menu",
    "restaurant menu",
    "AI food images",
    "visual menu",
    "contactless menu",
  ],
  authors: [{ name: "pexelplate" }],
  creator: "pexelplate",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || "https://pexelplate.vercel.app",
  ),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: "pexelplate - Visual Menu Platform",
    description:
      "Transform your menu into a visual experience with AI-generated food images.",
    siteName: "pexelplate",
  },
  twitter: {
    card: "summary_large_image",
    title: "pexelplate - Visual Menu Platform",
    description:
      "Transform your menu into a visual experience with AI-generated food images.",
    creator: "@pexelplate",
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
