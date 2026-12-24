import { test, expect } from "@playwright/test";
import { mkdir } from "node:fs/promises";

const routes = ["/", "/departments/", "/experience/", "/stores/", "/about/", "/contact/", "/privacy/"];
const viewports = [360, 390, 768, 1440];

test("primary and footer navigation reach all main pages", async ({ page }) => {
  await page.goto("/");
  for (const [label, path] of [["Departments","/departments/"],["Experience","/experience/"],["Stores","/stores/"],["About","/about/"],["Contact","/contact/"]]) {
    await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: label }).click();
    await expect(page).toHaveURL(new RegExp(path.replaceAll("/", "\\/") + "$"));
  }
  for (const [label, path] of [["About","/about/"],["Departments","/departments/"],["Experience","/experience/"],["Stores","/stores/"],["Contact","/contact/"],["Privacy","/privacy/"]]) {
    await page.getByRole("navigation", { name: "Footer navigation" }).getByRole("link", { name: label }).click();
    await expect(page).toHaveURL(new RegExp(path.replaceAll("/", "\\/") + "$"));
  }
});

test("store search, area filtering and empty state work", async ({ page }) => {
  await page.goto("/stores/");
  await page.waitForLoadState("networkidle");
  await page.getByLabel("Search stores").fill("Demo Market A");
  await expect(page.locator(".store-card")).toHaveCount(1);
  await expect(page.getByRole("heading", { name: "Demo Market A" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Demo Market B" })).toHaveCount(0);
  await page.getByLabel("Search stores").fill("");
  await expect(page.locator(".store-card")).toHaveCount(2);
  await page.getByLabel("Filter by area").selectOption("Sample area B");
  await expect(page.locator(".store-card")).toHaveCount(1);
  await expect(page.getByRole("heading", { name: "Demo Market B" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Demo Market A" })).toHaveCount(0);
  await page.getByLabel("Search stores").fill("no matching store");
  await expect(page.locator(".store-card")).toHaveCount(0);
  await expect(page.getByRole("status")).toContainText("No sample stores match");
});

test("mobile menu supports keyboard and open/close interaction", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  const menu = page.getByRole("button", { name: "Open navigation menu" });
  await menu.focus();
  await expect(menu).toBeFocused();
  await page.keyboard.press("Enter");
  const close = page.getByRole("button", { name: "Close navigation menu" });
  await expect(close).toBeVisible();
  await expect(close).toHaveAttribute("aria-expanded", "true");
  await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Stores" }).click();
  await expect(page).toHaveURL("http://127.0.0.1:3000/stores/");
});

test("all routes support direct entry and refresh", async ({ page }) => {
  for (const path of routes) {
    await page.goto(path);
    await expect(page.locator("main")).toBeVisible();
    await page.reload();
    await expect(page.locator("main")).toBeVisible();
  }
});

for (const width of viewports) {
  test(`all main pages have no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const path of routes) {
      await page.goto(path);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
      expect(overflow, `horizontal overflow at ${width}px on ${path}`).toBe(false);
    }
  });
}

test("custom 404 page is displayed for an unknown route", async ({ page }) => {
  const response = await page.goto("/this-page-does-not-exist/");
  expect(response?.status()).toBe(404);
  await expect(page.locator("main")).toContainText("This page is not on our shelves.");
});

test("captures desktop and mobile homepage handover screenshots", async ({ page }) => {
  await mkdir("artifacts", { recursive: true });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  await page.screenshot({ path: "artifacts/home-desktop.png", fullPage: true });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({ path: "artifacts/home-mobile.png", fullPage: true });
});

test("metadata is present on the homepage", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Ashritha Supermarket/);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /Discover Ashritha Supermarket/);
});

test("skip link is the first keyboard stop and reaches main content", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to main content" });
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main-content$/);
});

test("brand wordmark and local snacks artwork load successfully", async ({ page }) => {
  await page.goto("/");
  const logo = page.locator(".brand-logo");
  await expect(logo).toBeVisible();
  await expect.poll(() => logo.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
  await page.goto("/departments/");
  const snacks = page.locator('img[alt^="Illustration of Indian tea-time snacks"]');
  await expect(snacks).toBeVisible();
  await expect.poll(() => snacks.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
});
