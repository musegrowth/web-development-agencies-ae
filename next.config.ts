import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Logos and badges are small local files; serving them as-is works on any
  // host, including Cloudflare Workers, without a paid image service.
  images: { unoptimized: true },
  // Lets teammates open the dev server by its LAN IP or a Cloudflare tunnel.
  allowedDevOrigins: ["192.168.51.35", "*.trycloudflare.com"],
  async redirects() {
    return [
      // The site lives on www; send the bare domain there, keeping the path.
      {
        source: "/:path*",
        has: [{ type: "host", value: "webdevelopmentagencies.ae" }],
        destination: "https://www.webdevelopmentagencies.ae/:path*",
        permanent: true,
      },
      // Service pages removed in December 2026.
      ...["arabic-website-development", "website-redesign-migration", "website-maintenance"].map((slug) => ({
        source: `/categories/${slug}`,
        destination: "/categories/web-development",
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
