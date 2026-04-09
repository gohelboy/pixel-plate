import { PublicMenuView } from "@/components/menu/public-menu-view";
import { createClient } from "@/lib/supabase/server";

const appUrl =
  process.env.NEXT_PUBLIC_APP_URL || "https://digithela.vercel.app";

// Per-shop SEO: title uses root layout template "%s | Digithela"
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: shop } = await supabase
    .from("shops")
    .select("name, description, image_url, banner_url, address, slug")
    .eq("slug", slug)
    .single();

  if (!shop) {
    return {
      title: "Catalog not found",
      description: "The requested catalog is not available.",
      robots: { index: false, follow: false },
    };
  }

  const pageUrl = `${appUrl.replace(/\/$/, "")}/menu/${shop.slug}`;
  const rawDescription =
    shop.description?.trim() ||
    `Browse ${shop.name}'s visual catalog — items, prices, and details.${shop.address ? ` Located in ${shop.address}.` : ""}`;
  const description =
    rawDescription.length > 160
      ? `${rawDescription.slice(0, 157)}...`
      : rawDescription;

  const ogImage = shop.banner_url || shop.image_url;
  const images = ogImage
    ? [
        {
          url: ogImage,
          alt: `${shop.name} — catalog`,
        },
      ]
    : undefined;

  const ogTitle = shop.name;
  const keywords = [
    shop.name,
    shop.slug,
    "visual catalog",
    "menu",
    "Digithela",
  ];

  return {
    title: shop.name,
    description,
    keywords,
    alternates: {
      canonical: `/menu/${shop.slug}`,
    },
    openGraph: {
      title: ogTitle,
      description,
      url: pageUrl,
      siteName: "Digithela",
      locale: "en_US",
      type: "website",
      images,
    },
    twitter: {
      card: ogImage ? "summary_large_image" : "summary",
      title: ogTitle,
      description,
      images: ogImage ? [ogImage] : undefined,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  return <PublicMenuView slug={slug} />;
}
