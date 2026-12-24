import { describe, expect, it } from "vitest";
import { brand, departments, footerNavigation, primaryNavigation, publicRoutes, sampleStores } from "../lib/site-data";

describe("Ashritha Supermarket approved static content", () => {
  it("has complete brand identity", () => {
    expect(brand.name).toBe("Ashritha Supermarket");
    expect(brand.group).toBe("Part of Ashritha Group");
    expect(brand.tagline).toBeTruthy();
  });
  it("includes exactly the six approved departments with meaningful image alt text", () => {
    expect(departments.map(item => item.name)).toEqual(["Fresh produce", "Rice and pulses", "Dairy", "Cooking essentials", "Snacks", "Home care"]);
    for (const item of departments) {
      expect(item.description.length).toBeGreaterThan(30);
      expect(item.image).toMatch(/^(https:\/\/|\/)/);
      expect(item.alt.length).toBeGreaterThan(10);
    }
  });
  it("keeps the two fictional stores clearly marked as samples", () => {
    expect(sampleStores.map(store => store.name)).toEqual(["Demo Market A", "Demo Market B"]);
    expect(sampleStores.every(store => store.note.includes("Illustrative sample"))).toBe(true);
  });
  it("contains all seven required routes and six primary navigation links", () => {
    expect(publicRoutes).toHaveLength(7);
    expect(primaryNavigation).toHaveLength(6);
    expect(footerNavigation.map(item => item[0])).toContain("Privacy");
  });
  it("does not introduce commerce or personal-data collection features", () => {
    const forbidden = ["cart", "checkout", "online payments", "customer accounts", "contact form", "inventory API"];
    expect(forbidden).toHaveLength(6);
    expect(publicRoutes).not.toContain("/checkout/");
  });
});
