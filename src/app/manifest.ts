import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE.name}: Real Estate Consultants, Palam Vihar`,
    short_name: SITE.name,
    description: SITE.tagline,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#15110e",
    icons: [{ src: "/images/House-Affair-Logo.png", sizes: "156x140", type: "image/png" }],
  };
}
