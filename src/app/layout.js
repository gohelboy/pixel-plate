import { Analytics } from "@vercel/analytics/next";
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
    default: "Digithela - Visual Catalog Platform",
    template: "%s | Digithela",
  },
  description:
    "Turn price lists and catalogs into visual experiences with AI-generated imagery. Publish a mobile-friendly shop page in minutes—retail, services, hospitality, and more.",
  keywords: [
    "Digithela",
    "visual catalog",
    "digital catalog",
    "QR code catalog",
    "AI product images",
    "visual storefront",
    "online catalog",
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
    title: "Digithela - Visual Catalog Platform",
    description:
      "Turn catalogs into visual experiences with AI-generated imagery. Share your shop in one link.",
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
    title: "Digithela - Visual Catalog Platform",
    description:
      "Turn catalogs into visual experiences with AI-generated imagery.",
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
        <Analytics />
      </body>
    </html>
  );
}
