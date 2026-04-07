import { PublicMenuView } from "@/components/menu/public-menu-view";
import { createClient } from "@/lib/supabase/server";

// Generate dynamic metadata for SEO
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: shop } = await supabase
    .from("shops")
    .select("name, description, image_url, banner_url")
    .eq("slug", slug)
    .single();

  if (!shop) {
    return {
      title: "Catalog not found | Digithela",
      description: "The requested catalog is not available.",
    };
  }

  const title = `${shop.name} | Digithela`;
  const description =
    shop.description ||
    `Browse the catalog at ${shop.name}. View items, prices, and details.`;
  const images = [shop.banner_url || shop.image_url].filter(Boolean);

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: images.length > 0 ? images : undefined,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: images.length > 0 ? images : undefined,
    },
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  return <PublicMenuView slug={slug} />;
}
