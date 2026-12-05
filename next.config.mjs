/** @type {import('next').NextConfig} */
const nextConfig = {
  // Overridable so a verification build can run without touching a running `next dev` cache.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  images: {
    // AVIF is ~20-30% smaller than WebP; browsers without AVIF still get WebP.
    formats: ["image/avif", "image/webp"],
    // Default deviceSizes starts at 640px — any <Image> whose `sizes` prop mixes
    // a vw value with a fixed px value gets classified as "responsive" and only
    // ever serves from this list, even when the container is much smaller (e.g.
    // ~200-400px product thumbnails). Adding smaller candidates here lets Next
    // pick an appropriately small width instead of always serving 640px+.
    deviceSizes: [256, 384, 480, 640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "lyraenterprise.co.in",
      },
      {
        protocol: "https",
        hostname: "www.lyraenterprise.co.in",
      },
      {
        protocol: "https",
        hostname: "cdni.iconscout.com",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        // Static images are cached for a year. When replacing an image, give it a new file name
        // (or a ?v= query), otherwise browsers and the image optimiser keep serving the old one.
        // /_next/static is already served immutable by Next.js.
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.lyraenterprise.co.in" }],
        destination: "https://lyraenterprise.co.in/:path*",
        permanent: true,
      },
      {
        source: "/blog/lnt-manapakkam-chennai-iot-vending-machines",
        destination: "/blog/lnt-manapakkam-case-study",
        permanent: true,
      },
      {
        // Misspelt URL that picked up impressions in Search Console.
        source: "/government-schemen-menstrual-hygiene",
        destination: "/government-schemes-menstrual-hygiene",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
