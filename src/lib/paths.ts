/**
 * Central URL/path resolver for dual static export targets:
 *   - IITK primary:        basePath = '/~chaitanyav23', siteUrl = 'https://home.iitk.ac.in/~chaitanyav23'
 *   - GitHub Pages alt.:   basePath = '',               siteUrl = 'https://chaitanyav23.github.io'
 *
 * Next.js automatically prefixes <Link href="..."> and its own JS/CSS bundles
 * with basePath. Static assets referenced via <img src>, <link rel="icon">,
 * and Open Graph metadata must pass through withBasePath() / absoluteUrl().
 */
const rawBase = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
export const BASE_PATH = rawBase.endsWith('/') ? rawBase.slice(0, -1) : rawBase;

const rawSite = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://home.iitk.ac.in/~chaitanyav23';
export const SITE_URL = rawSite.endsWith('/') ? rawSite.slice(0, -1) : rawSite;

export function withBasePath(path: string): string {
  if (/^(https?:|mailto:|#)/.test(path)) return path;
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${BASE_PATH}${clean}`;
}

export function absoluteUrl(path = '/'): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${clean}`;
}
