import { describe, expect, it } from "vitest";
import {
  BANNER,
  FLAVORS,
  FLAVOR_CARDS,
  HERO_IMAGE,
  MANTECADA_IMAGE,
  PRODUCTS,
} from "./products";
import { SITE } from "./site";

describe("catálogo", () => {
  it("tiene 5 presentaciones con ids únicos y precios válidos", () => {
    expect(PRODUCTS).toHaveLength(5);
    expect(new Set(PRODUCTS.map((product) => product.id)).size).toBe(5);
    for (const product of PRODUCTS) {
      expect(product.price).toBeGreaterThan(0);
    }
  });

  it("cada producto tiene su foto propia con texto alternativo", () => {
    for (const product of PRODUCTS) {
      expect(product.image.src).toBe(`/images/productos/${product.id}.webp`);
      expect(product.image.alt.length).toBeGreaterThan(20);
    }
    expect(new Set(PRODUCTS.map((product) => product.image.src)).size).toBe(5);
  });

  it("usa las fotos reales en hero, sabores, banner y mantecadas", () => {
    expect(HERO_IMAGE.src).toBe("/images/hero-plaza.webp");
    expect(FLAVOR_CARDS.map((card) => card.image.src)).toEqual([
      "/images/sabor-arroz-solo.webp",
      "/images/sabor-arroz-pina.webp",
    ]);
    expect(BANNER.images.map((image) => image.src)).toEqual([
      "/images/banner-arroz-solo.webp",
      "/images/banner-arroz-pina.webp",
    ]);
    expect(BANNER.title.length).toBeGreaterThan(20);
    expect(MANTECADA_IMAGE.src).toBe("/images/mantecadas.webp");
  });
});

describe("SEO on-page", () => {
  it("el title cabe en el SERP y lidera con la palabra clave", () => {
    expect(SITE.title.startsWith("Masato de arroz")).toBe(true);
    expect(SITE.title.length).toBeGreaterThanOrEqual(50);
    expect(SITE.title.length).toBeLessThanOrEqual(60);
  });

  it("la meta description tiene largo recomendado y llamada a la acción", () => {
    expect(SITE.description.length).toBeGreaterThanOrEqual(140);
    expect(SITE.description.length).toBeLessThanOrEqual(160);
    expect(SITE.description).toContain("WhatsApp");
  });

  it("las palabras clave cubren producto, variedades, sabores y mantecadas", () => {
    const keywords = SITE.keywords.join(" | ");
    for (const term of [
      "masato de arroz",
      "masato de arroz con piña",
      "masato artesanal",
      "La Provincia de Vélez",
      "comprar masato de arroz",
      "masato a domicilio",
      "mantecadas por encargo",
    ]) {
      expect(keywords).toContain(term);
    }
    expect(FLAVORS).toEqual(["Arroz Solo", "Arroz con Piña"]);
  });
});
