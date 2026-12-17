import { describe, expect, it } from "vitest";
import { BASE_PATH, asset } from "./asset";
import { SITE, SITE_URL } from "@/data/site";

describe("dominio propio", () => {
  it("sirve los assets desde la raíz del dominio (sin subruta)", () => {
    expect(BASE_PATH).toBe("");
    expect(asset("/images/hero-plaza.webp")).toBe("/images/hero-plaza.webp");
    expect(asset("og-image.png")).toBe("/og-image.png");
  });

  it("la URL de producción y la canónica usan provinciadevelez.com", () => {
    expect(SITE.customDomain).toBe("provinciadevelez.com");
    expect(SITE.productionUrl).toBe("https://provinciadevelez.com");
    expect(SITE_URL).toBe("https://provinciadevelez.com");
  });
});
