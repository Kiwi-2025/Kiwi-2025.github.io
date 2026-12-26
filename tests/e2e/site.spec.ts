import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("navigation and native controls follow the selected theme @responsive", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  await expect(page.locator("h1")).toHaveCount(1);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

  const root = page.locator("html");
  const toggle = page.getByRole("button", { name: "Toggle color mode" });
  await expect(root).toHaveCSS("color-scheme", "light");
  await toggle.click();
  await expect(root).toHaveCSS("color-scheme", "dark");
  await page.locator(".nav-links").getByRole("link", { name: "Search" }).click();
  await expect(page.getByRole("searchbox")).toHaveCSS("color-scheme", "dark");
  await toggle.click();
  await expect(root).toHaveCSS("color-scheme", "light");
});

test("internal navigation links resolve", async ({ page }) => {
  const links = new Set<string>();

  for (const hub of ["/", "/blog/", "/categories/", "/tags/"]) {
    await page.goto(hub);
    for (const href of await page.locator('a[href^="/"]').evaluateAll((anchors) =>
      anchors.map((anchor) => (anchor as HTMLAnchorElement).href)
    )) {
      const url = new URL(href);
      url.hash = "";
      links.add(url.href);
    }
  }

  for (const url of links) {
    const response = await page.request.get(url);
    expect.soft(response.status(), url).toBeLessThan(400);
  }
});

const auditedPages = ["/"];

for (const path of auditedPages) {
  test(`has no serious accessibility violations: ${path}`, async ({ page }) => {
    await page.goto(path);
    const results = await new AxeBuilder({ page }).analyze();
    const blockingViolations = results.violations.filter(({ impact }) => impact === "critical" || impact === "serious");
    expect(blockingViolations).toEqual([]);
  });
}
