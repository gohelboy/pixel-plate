export default function robots() {
  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL || "https://digithela.vercel.app";

  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/shops", "/menu/", "/pricing", "/privacy", "/terms"],
        disallow: ["/dashboard", "/api/", "/login", "/signup"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
