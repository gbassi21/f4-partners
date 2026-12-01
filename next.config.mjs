/** @type {import('next').NextConfig} */
const isExport = process.env.GITHUB_PAGES === 'true';
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const nextConfig = {
  ...(isExport ? { output: 'export', trailingSlash: true } : { trailingSlash: false }),
  basePath,
  assetPrefix: basePath || undefined,
  images: { unoptimized: true, remotePatterns: [{ protocol: 'https', hostname: 'images.unsplash.com' }] },
  reactStrictMode: true
};
export default nextConfig;
