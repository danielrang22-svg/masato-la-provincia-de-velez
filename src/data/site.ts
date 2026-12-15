export const SITE = {
  name: "Masato La Provincia de Vélez",
  brandName: "La Provincia de Vélez",
  brandSubtitle: "Masato Artesanal",
  title: "Masato de arroz La Provincia de Vélez | Casero y artesanal",
  description:
    "Masato de arroz casero de La Provincia de Vélez: Arroz Solo o Arroz con Piña, 5 presentaciones desde $4.000 y mantecadas por encargo. Pide por WhatsApp.",
  locale: "es_CO",
  currency: "COP",
  whatsappNumber: "573112473650",
  whatsappDisplay: "311 247 3650",
  productionUrl:
    "https://danielrang22-svg.github.io/masato-la-provincia-de-velez",
  locality: "Vélez",
  region: "Santander",
  country: "CO",
  keywords: [
    "masato de arroz",
    "masato de arroz casero",
    "masato de arroz con piña",
    "masato de piña con arroz",
    "masato artesanal",
    "masato La Provincia de Vélez",
    "masato santandereano",
    "masato de Vélez Santander",
    "bebida típica de Santander",
    "bebida fermentada de arroz",
    "comprar masato de arroz",
    "masato a domicilio",
    "pedir masato por WhatsApp",
    "garrafa de masato de 5 litros",
    "masato para Navidad y novenas",
    "mantecadas por encargo",
    "mantecadas santandereanas",
    "mantecadas navideñas",
  ],
} as const;

/** Public URL where the landing lives (no trailing slash). */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? SITE.productionUrl
).replace(/\/+$/, "");
