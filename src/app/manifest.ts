import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ravi Arts Enterprises - Printing & Signage Solutions",
    short_name: "Ravi Arts",
    description:
      "Premier printing, flex banners, LED glow sign boards, and 3D acrylic letters in Kasna, Greater Noida, Delhi NCR, UP.",
    start_url: "/",
    display: "standalone",
    orientation: "any",
    lang: "en-IN",
    categories: ["business", "design", "productivity"],
    background_color: "#ffffff",
    theme_color: "#07172d",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
