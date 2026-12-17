import { MANTECADA_NOTE, MANTECADA_ORDER, PRODUCTS } from "@/data/products";
import { SITE, SITE_URL } from "@/data/site";

const prices = PRODUCTS.map((product) => product.price);

export const STRUCTURED_DATA = [
  {
    "@context": "https://schema.org",
    "@type": "Bakery",
    "@id": `${SITE_URL}/#negocio`,
    name: SITE.name,
    alternateName: "Masato artesanal La Provincia de Vélez",
    description: SITE.description,
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/og-image.png`,
    logo: `${SITE_URL}/icon.svg`,
    telephone: `+${SITE.whatsappNumber}`,
    priceRange: "$4.000 - $35.000 COP",
    servesCuisine: "Colombiana",
    currenciesAccepted: SITE.currency,
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE.locality,
      addressRegion: SITE.region,
      addressCountry: SITE.country,
    },
    areaServed: {
      "@type": "City",
      name: SITE.locality,
      containedInPlace: { "@type": "AdministrativeArea", name: SITE.region },
    },
    makesOffer: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Product",
          name: "Masato de arroz artesanal La Provincia de Vélez",
          description:
            "Masato de arroz casero en dos variedades, Arroz Solo y Arroz con Piña, en presentaciones de 250 ml, 1 L, 2 L, 3 L y 5 L.",
          image: [
            `${SITE_URL}/images/hero-plaza.webp`,
            `${SITE_URL}/images/productos/garrafa-5l.webp`,
          ],
          brand: { "@type": "Brand", name: SITE.brandName },
          category: "Bebida fermentada de arroz",
        },
        priceCurrency: SITE.currency,
        lowPrice: Math.min(...prices),
        highPrice: Math.max(...prices),
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/#catalogo`,
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Product",
          name: "Mantecada Completa artesanal por encargo La Provincia de Vélez",
          description: `Mantecada horneada bajo pedido con receta casera tradicional. ${MANTECADA_NOTE}, ideal para Navidad, novenas y celebraciones en familia.`,
          image: [`${SITE_URL}/images/mantecadas.webp`],
          brand: { "@type": "Brand", name: SITE.brandName },
        },
        price: MANTECADA_ORDER.price,
        priceCurrency: SITE.currency,
        availability: "https://schema.org/PreOrder",
        url: `${SITE_URL}/#mantecadas`,
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#web`,
    name: SITE.name,
    url: `${SITE_URL}/`,
    inLanguage: "es-CO",
    publisher: { "@id": `${SITE_URL}/#negocio` },
  },
];

/** Serialises JSON-LD safely for inline <script> tags. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
