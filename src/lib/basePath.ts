const isProd = process.env.NODE_ENV === "production";
const basePath = isProd ? "/portfolio-site" : "";

export function assetPath(path: string): string {
  if (!path) return path;
  // Already prefixed or external URL
  if (path.startsWith("http") || path.startsWith("data:")) return path;
  return `${basePath}${path.startsWith("/") ? path : `/${path}`}`;
}

export { basePath };
