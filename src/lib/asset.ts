/**
 * Prefixes public assets with the deploy base path (GitHub Pages serves the
 * landing from /masato-la-provincia-de-velez). Mirrors next.config.ts.
 */
const REPO_BASE_PATH = "/masato-la-provincia-de-velez";

export const BASE_PATH = (
  process.env.NEXT_PUBLIC_BASE_PATH ??
  (process.env.NODE_ENV === "production" ? REPO_BASE_PATH : "")
).replace(/\/+$/, "");

export function asset(path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${clean}`;
}
