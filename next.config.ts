import type { NextConfig } from "next";

/**
 * Dual-mode config:
 * - Default (dev / Vercel / standalone): `output: "standalone"` with API routes
 *   and Prisma — full dynamic Next.js.
 * - GitHub Pages static export: set `GITHUB_PAGES=1` at build time to produce a
 *   fully static site under `out/`. API routes are pruned; the client falls
 *   back to curated data + a mailto link for the contact form.
 */
const isGithubPages = process.env.GITHUB_PAGES === "1";

const nextConfig: NextConfig = {
  output: isGithubPages ? "export" : "standalone",
  // GitHub Pages serves from a custom apex domain (bhaskarkaphle.com.np),
  // so no base path is needed in either mode.
  basePath: "",
  // Static export requires unoptimized images (no server-side optimizer).
  images: {
    unoptimized: isGithubPages,
  },
  // Trailing slashes play nicely with GitHub Pages' static file server.
  trailingSlash: isGithubPages,
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
};

export default nextConfig;
