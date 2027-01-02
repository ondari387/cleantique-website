/**
 * Every public page is fixed at build time, so the site is exported as plain static files (./out).
 * Vercel serves static files without using ISR Reads or Fast Origin Transfer, which the free plan limits.
 *
 * Because of that:
 * - redirects, headers and image sizes live in vercel.json (Next.js ignores them for static exports)
 * - the quote form, enquiries inbox and content-editor sign-in are standalone Vercel Functions in /api
 *
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    loader: "custom",
    loaderFile: "./src/lib/imageLoader.ts",
    // Vercel counts every photo + width it makes (5,000 a month on the free plan), so only a few widths are offered.
    // Our photos are at most about 1,670 px wide. Keep this list the same as images.sizes in vercel.json.
    imageSizes: [384],
    deviceSizes: [640, 828, 1200, 1600],
  },
};

export default nextConfig;
