import { test, expect } from "@playwright/test";
import { goLinks } from "../src/lib/go-links";

test.describe("Short links", () => {
  test("redirects temporarily to the destination", async ({ request }) => {
    const response = await request.get("/go/book-assets", { maxRedirects: 0 });

    expect(response.status()).toBe(307);
    // The route normalises the URL, e.g. adding a slash to a bare origin.
    expect(response.headers()["location"]).toBe(new URL(goLinks["book-assets"]).href);
  });

  test("shows a 404 page with a home link for unknown slugs", async ({ page }) => {
    const response = await page.goto("/go/nope");

    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: "Link not found" })).toBeVisible();
    await page.getByRole("link", { name: "Go to the home page" }).click();
    await expect(page).toHaveURL("/");
  });

  test("shows the same 404 page for a bare /go", async ({ page }) => {
    const response = await page.goto("/go");

    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: "Link not found" })).toBeVisible();
  });
});
