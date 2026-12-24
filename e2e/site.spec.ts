import { test, expect } from "@playwright/test";

test("primary navigation opens all informational pages", async ({ page }) => {
  await page.goto("/");
  for (const [label, path] of [
    ["Departments", "/departments/"],
    ["Experience", "/experience/"],
    ["Stores", "/stores/"],
    ["About", "/about/"],
    ["Contact", "/contact/"]
  ]) {
    await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: label }).click();
    await expect(page).toHaveURL(new RegExp(path.replaceAll("/", "\\/") + "$"));
  }
});

test("store directory searches and shows an empty state", async ({ page }) => {
  await page.goto("/stores/");
  await page.getByLabel("Search stores").fill("Demo Market A");
  await expect(page.getByRole("heading", { name: "Demo Market A" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Demo Market B" })).toHaveCount(0);
  await page.getByLabel("Search stores").fill("no matching store");
  await expect(page.getByRole("status")).toContainText("No sample stores match");
});

test("mobile menu can be opened and navigated", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const menu = page.getByRole("button", { name: /menu/i });
  await menu.click();
  await expect(menu).toHaveAttribute("aria-expanded", "true");
  await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Stores" }).click();
  await expect(page).toHaveURL(/\/stores\/$/);
});

test("all main pages avoid horizontal overflow on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  for (const path of ["/", "/departments/", "/experience/", "/stores/", "/about/", "/contact/", "/privacy/"]) {
    await page.goto(path);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    expect(overflow, `horizontal overflow on ${path}`).toBe(false);
  }
});
