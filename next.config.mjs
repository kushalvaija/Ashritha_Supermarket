/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // Playwright accesses the dev server through 127.0.0.1.
  allowedDevOrigins: ["127.0.0.1"]
};
export default nextConfig;
