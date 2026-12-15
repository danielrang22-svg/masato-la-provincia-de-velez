import { PRODUCTS } from "@/data/products";
import { SITE, SITE_URL } from "@/data/site";

const prices = PRODUCTS.map((product) => product.price);

export const STRUCTURED_DATA = [
  {
    "@context": "https://schema.org",
    "@type": "Bakery",
    "@id": `${SITE_URL}/#negocio`,
    name: SITE.name,
    description: SITE.description,
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/og-image.png`,
    telephone: `+${SITE.whatsappNumber}`,
    priceRange: "$4.000 - $35.000 COP",
    servesCuisine: "Colombiana",
    currenciesAccepted: SITE.currency,
    makesOffer: {
      "@type": "Offer",
      itemOffered: {
        "@type": "Product",
        name: "Masato de arroz artesanal La Provincia de Vélez",
        description:
          "Masato de arroz casero en dos variedades, Arroz Solo y Arroz con Piña, en presentaciones de 250 ml a 5 litros. Mantecadas artesanales por encargo.",
        image: [`${SITE_URL}/images/hero-masato.jpg`],
        brand: { "@type": "Brand", name: SITE.brandName },
      },
      priceCurrency: SITE.currency,
      lowPrice: Math.min(...prices),
      highPrice: Math.max(...prices),
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/#catalogo`,
    },
  },
];

/** Serialises JSON-LD safely for inline <script> tags. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
