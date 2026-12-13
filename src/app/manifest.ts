import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Zain's Serenity",
    short_name: "Serenity",
    description: "A thoughtful single-property hospitality experience.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    display_override: ["standalone", "minimal-ui"],
    background_color: "#F1EFE6",
    theme_color: "#F1EFE6",
    orientation: "portrait-primary",
    categories: ["travel", "lifestyle"],
    icons: [
      { src: "/brand/still-pwa-icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
      { src: "/brand/still-pwa-maskable.svg", sizes: "any", type: "image/svg+xml", purpose: "maskable" },
      { src: "/images/favicon/apple-touch-icon.png", sizes: "180x180", type: "image/png", purpose: "any" },
    ],
  };
}
