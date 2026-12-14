/** @type {import('next').NextConfig} */
// GitHub Pages:
//  - repo "<user>.github.io"  -> NEXT_PUBLIC_BASE_PATH vide
//  - repo "portfolio"         -> NEXT_PUBLIC_BASE_PATH=/portfolio
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig = {
  output: "export",
  basePath,
  assetPrefix: basePath || undefined,
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
