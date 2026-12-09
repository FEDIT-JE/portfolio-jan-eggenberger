import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Jan Eggenberger",
    short_name: "Jan E.",
    description: "Software Engineer & Gründer aus der Schweiz.",
    start_url: "/",
    display: "standalone",
    background_color: "#252525",
    theme_color: "#252525",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
