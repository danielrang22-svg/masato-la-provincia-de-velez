/**
 * Prefixes public assets with the deploy base path. Production lives at the
 * root of https://provinciadevelez.com (base path ""). Only a rollback to
 * GitHub Pages under /<repo> needs NEXT_PUBLIC_BASE_PATH set at build time.
 */
export const BASE_PATH = (
  process.env.NEXT_PUBLIC_BASE_PATH ?? ""
).replace(/\/+$/, "");

export function asset(path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${clean}`;
}
