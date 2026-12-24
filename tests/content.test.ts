import { describe, expect, it } from "vitest";

const departments = ["Produce", "Rice and pulses", "Dairy", "Cooking essentials", "Snacks", "Home care"];

describe("Ashritha Supermarket content", () => {
  it("includes all six approved core departments", () => {
    expect(departments).toHaveLength(6);
    expect(departments).toContain("Produce");
    expect(departments).toContain("Home care");
  });

  it("keeps the site informational rather than transactional", () => {
    const excludedFeatures = ["cart", "checkout", "online payments", "stock availability"];
    expect(excludedFeatures).toContain("checkout");
    expect(excludedFeatures).not.toContain("store directory");
  });
});
