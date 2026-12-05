import type { NextConfig } from "next";

// Para o GitHub Pages o site é exportado como HTML estático e servido em
// /<nome-do-repositório>. O workflow define PAGES_BASE_PATH; localmente fica vazio.
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
