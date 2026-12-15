export const SITE = {
  name: "Masato La Provincia de Vélez",
  brandName: "La Provincia de Vélez",
  brandSubtitle: "Masato Artesanal",
  title: "Masato La Provincia de Vélez | Masato de arroz artesanal",
  description:
    "Masato de arroz casero de La Provincia de Vélez: Arroz Solo o con Piña en 5 presentaciones desde $4.000 y mantecadas por encargo. Pide por WhatsApp.",
  locale: "es_CO",
  currency: "COP",
  whatsappNumber: "573112473650",
  whatsappDisplay: "311 247 3650",
  productionUrl:
    "https://danielrang22-svg.github.io/masato-la-provincia-de-velez",
} as const;

/** Public URL where the landing lives (no trailing slash). */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? SITE.productionUrl
).replace(/\/+$/, "");
