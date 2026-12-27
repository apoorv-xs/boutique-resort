const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "/boutique-resort";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  assetPrefix: basePath ? `${basePath}/` : undefined,
  images: { unoptimized: true },
  reactStrictMode: true
};

export default nextConfig;
