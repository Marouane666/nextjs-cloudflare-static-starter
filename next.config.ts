import type { NextConfig } from "next";

// Static export: `next build` writes plain HTML/CSS/JS to ./out.
// Cloudflare Workers serves that folder as static assets (see wrangler.jsonc).
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true }, // no image optimization server in a static export
  trailingSlash: true, // /about -> /about/index.html, matches how static assets are served
};

export default nextConfig;
