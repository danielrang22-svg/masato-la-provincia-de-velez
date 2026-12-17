export const SITE = {
  name: "Masato La Provincia de Vélez",
  brandName: "La Provincia de Vélez",
  brandSubtitle: "Masato Artesanal",
  title: "Masato de arroz y piña en Bogotá | La Provincia de Vélez",
  description:
    "Masato de arroz y piña casero en Bogotá, de La Provincia de Vélez. Arroz Solo o con Piña desde $4.000 y mantecadas por encargo. Pide por WhatsApp.",
  locale: "es_CO",
  currency: "COP",
  whatsappNumber: "573112473650",
  whatsappDisplay: "311 247 3650",
  productionUrl: "https://provinciadevelez.com",
  customDomain: "provinciadevelez.com",
  locality: "Bogotá",
  region: "Bogotá D.C.",
  country: "CO",
  // Términos tomados del autocompletado real de Google Colombia (búsquedas de masato, mantecadas y Bogotá).
  keywords: [
    "masato de arroz",
    "masato de arroz y piña",
    "masato de arroz con piña",
    "masato de piña y arroz",
    "masato de arroz casero",
    "masato artesanal",
    "masato santandereano",
    "masato de arroz santandereano",
    "masato colombiano",
    "masato de arroz beneficios",
    "masato de arroz precio",
    "comprar masato de arroz",
    "donde comprar masato de arroz",
    "masato a domicilio",
    "masato La Provincia de Vélez",
    "masato para Navidad y novenas",
    "mantecadas por encargo",
    "mantecadas caseras",
    "mantecadas santandereanas",
    "mantecadas colombianas",
    "mantecada completa",
    // Búsquedas locales en Bogotá (autocompletado Google Colombia).
    "masato bogota",
    "masato de arroz bogota",
    "masato en bogota",
    "masato venta bogota",
    "masato precio bogota",
    "masato bogotano",
    "donde comprar masato de arroz en bogota",
    "donde comprar masato en bogota",
    "masato a domicilio bogotá",
    "mantecadas bogota",
  ],
} as const;

/** Public URL where the landing lives (no trailing slash). */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? SITE.productionUrl
).replace(/\/+$/, "");
