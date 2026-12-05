/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: the whole site builds to /out and deploys to Cloudflare Pages as-is.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
};
export default nextConfig;
