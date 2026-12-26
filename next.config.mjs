import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const deployTarget = process.env.DEPLOY_TARGET || 'ghpages';
const isIitk = deployTarget === 'iitk';
const basePath =
  process.env.NEXT_PUBLIC_BASE_PATH !== undefined
    ? process.env.NEXT_PUBLIC_BASE_PATH
    : isIitk
      ? '/~chaitanyav23'
      : '';

const nextConfig = {
  output: 'export',
  outputFileTracingRoot: __dirname,
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  reactStrictMode: true,
  poweredByHeader: false,
  eslint: {
    dirs: ['src'],
  },
  webpack: (config) => {
    config.watchOptions = {
      ...config.watchOptions,
      ignored: ['**/.preservation/**', '**/out/**', '**/out-ghpages/**', '**/.next/**'],
    };
    return config;
  },
};

export default nextConfig;
