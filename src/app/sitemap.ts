import type { MetadataRoute } from "next";
const routes = ["/", "/about", "/rooms", "/gallery", "/contact", "/privacy", "/terms", "/cookie-preferences"];
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_BASE_URL || process.env.NEXTAUTH_URL || "http://localhost:3000";
  const now = new Date();
  return routes.map((route) => ({ url: new URL(route, base).toString(), lastModified: now, changeFrequency: route === "/" ? "weekly" : "monthly", priority: route === "/" ? 1 : route === "/rooms" ? 0.9 : 0.6 }));
}
