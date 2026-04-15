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

/** Hostname only, e.g. nonrelenting-sammy-beadlike.ngrok-free.dev — optional if wildcards are not enough. */
function tunnelHostnameFromEnv() {
  const raw = process.env.NGROK_TUNNEL_HOST?.trim();
  if (!raw) return null;
  try {
    const withProto = raw.includes("://") ? raw : `https://${raw}`;
    return new URL(withProto).hostname;
  } catch {
    return null;
  }
}

const tunnelHost = tunnelHostnameFromEnv();

const nextConfig = {
  // Dev-only: allow tunnels (ngrok, etc.) to load `/_next` and RSC; localhost works without this.
  // https://nextjs.org/docs/app/api-reference/config/next-config-js/allowedDevOrigins
  //
  // If the browser spins forever on the ngrok URL: (1) run `npm run dev:ngrok` (2) start ngrok with
  //   ngrok http 3000 --host-header=localhost:3000
  // (3) on free ngrok, click "Visit Site" on the warning page (4) optional: NGROK_TUNNEL_HOST=<hostname> in .env
  allowedDevOrigins: [
    "*.ngrok-free.dev",
    "*.ngrok-free.app",
    "*.ngrok.io",
    "*.ngrok.app",
    "192.168.1.10",
    ...(tunnelHost ? [tunnelHost] : []),
  ],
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
