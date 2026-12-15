import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";
import { BASE_PATH } from "@/lib/asset";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.name,
    short_name: "La Provincia",
    description: SITE.description,
    lang: "es-CO",
    start_url: `${BASE_PATH}/`,
    scope: `${BASE_PATH}/`,
    display: "standalone",
    background_color: "#fff9ea",
    theme_color: "#780009",
    icons: [
      {
        src: `${BASE_PATH}/icon.svg`,
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
