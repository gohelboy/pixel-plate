/** @type {import('next').NextConfig} */
const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  "https://nheppaszbxiiepuzqwym.supabase.co";

let supabaseHostname = "nheppaszbxiiepuzqwym.supabase.co";
try {
  supabaseHostname = new URL(supabaseUrl).hostname;
} catch {
  // keep fallback hostname
}

const nextConfig = {
  env: {
    NEXT_PUBLIC_SUPABASE_URL: "https://nheppaszbxiiepuzqwym.supabase.co",
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:
      "sb_publishable_2WqoZoPH4pstyz3UxK65Uw__YIbWV3y",
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: supabaseHostname,
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
};

export default nextConfig;
