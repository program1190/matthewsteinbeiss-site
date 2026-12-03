import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  // Build plain static files into out/ so Cloudflare can host the site.
  output: "export",
  // Cloudflare static hosting has no Next.js image optimizer, so images are
  // served as-is from public/art (they're pre-sized for the web).
  images: { unoptimized: true },
};

export default nextConfig;
