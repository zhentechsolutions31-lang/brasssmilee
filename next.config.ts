import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static HTML export for Hostinger shared hosting: `next build` writes
  // a plain `out/` folder that can be uploaded by FTP — no Node server.
  output: "export",
  // The indexed WordPress URLs all end with a trailing slash — keep them
  // identical so Google sees the same URLs after the migration.
  trailingSlash: true,
  images: {
    // No image-optimization server on static hosting, so serve the
    // WordPress featured images as-is.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cms.brasssmilee.it.com",
        pathname: "/wp-content/uploads/**",
      },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
