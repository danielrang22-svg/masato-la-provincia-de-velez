import { describe, expect, it } from "vitest";
import {
  BANNER,
  FLAVORS,
  FLAVOR_CARDS,
  HERO_IMAGE,
  MANTECADA_IMAGE,
  MANTECADA_ORDER,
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

describe("mantecada", () => {
  it("tiene precio publicado de $22.000 COP", () => {
    expect(MANTECADA_ORDER.name).toBe("Mantecada Completa");
    expect(MANTECADA_ORDER.price).toBe(22000);
  });
});

describe("SEO on-page", () => {
  it("el title cabe en el SERP y lidera con la búsqueda principal", () => {
    expect(SITE.title.startsWith("Masato de arroz y piña")).toBe(true);
    expect(SITE.title.length).toBeGreaterThanOrEqual(50);
    expect(SITE.title.length).toBeLessThanOrEqual(60);
  });

  it("la meta description tiene largo recomendado y llamada a la acción", () => {
    expect(SITE.description.length).toBeGreaterThanOrEqual(140);
    expect(SITE.description.length).toBeLessThanOrEqual(160);
    expect(SITE.description).toContain("WhatsApp");
    expect(SITE.description.toLowerCase()).toContain("masato de arroz y piña");
    expect(SITE.description).toContain("Bogotá");
  });

  it("declara la ubicación en Bogotá para SEO local", () => {
    expect(SITE.title).toContain("Bogotá");
    expect(SITE.locality).toBe("Bogotá");
    expect(SITE.region).toBe("Bogotá D.C.");
  });

  it("las palabras clave cubren las búsquedas reales de masato, mantecadas y Bogotá", () => {
    const keywords = SITE.keywords.join(" | ").toLowerCase();
    for (const term of [
      "masato de arroz",
      "masato de arroz y piña",
      "masato de arroz con piña",
      "masato santandereano",
      "comprar masato de arroz",
      "donde comprar masato de arroz",
      "masato a domicilio",
      "mantecadas por encargo",
      "mantecada completa",
      "masato de arroz bogota",
      "donde comprar masato de arroz en bogota",
      "masato a domicilio bogotá",
      "masato venta bogota",
      "mantecadas bogota",
    ]) {
      expect(keywords).toContain(term);
    }
    expect(FLAVORS).toEqual(["Arroz Solo", "Arroz con Piña"]);
  });
});
