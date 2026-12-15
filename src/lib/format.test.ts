import { describe, expect, it } from "vitest";
import { formatCOP } from "./format";

describe("formatCOP", () => {
  it("formats amounts with Colombian dot separators", () => {
    expect(formatCOP(4000)).toBe("$4.000");
    expect(formatCOP(35000)).toBe("$35.000");
    expect(formatCOP(1200000)).toBe("$1.200.000");
  });

  it("returns 'Por cotizar' when there is no price", () => {
    expect(formatCOP(0)).toBe("Por cotizar");
  });
});
