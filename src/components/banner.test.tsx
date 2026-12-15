import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BANNER } from "@/data/products";
import { Banner } from "./Banner";

describe("Banner", () => {
  it("muestra el titular, las dos fotos y los dos CTA", () => {
    render(<Banner />);

    expect(
      screen.getByRole("heading", { level: 2, name: BANNER.title }),
    ).toBeInTheDocument();

    const images = screen.getAllByRole("img");
    expect(images).toHaveLength(2);
    expect(images[0]).toHaveAttribute("alt", BANNER.images[0].alt);

    expect(
      screen.getByRole("link", { name: /Ver presentaciones/ }),
    ).toHaveAttribute("href", "#catalogo");

    const whatsapp = screen.getByRole("link", { name: /Pedir por WhatsApp/ });
    expect(whatsapp.getAttribute("href")).toMatch(
      /^https:\/\/wa\.me\/573112473650\?text=/,
    );
    expect(whatsapp).toHaveAttribute("target", "_blank");
  });
});
