import { home, staging } from "@/config/routes";
import { isProduction, isStaging, stage } from "@/config/stage";
import { type APIRequestContext, expect, test } from "@playwright/test";
import { JSDOM } from "jsdom";
import { relevantRoutes } from "./utils/relevantRoutes";

const TITLE_404 = "Seite nicht gefunden — Zentrum für Legistik";

const getTitle = (title?: string) =>
  title === "Zentrum für Legistik" ? title : `${title} — Zentrum für Legistik`;

async function getDocument(request: APIRequestContext, path: string) {
  const html = await (await request.get(path)).text();
  return new JSDOM(html).window.document;
}

test.describe("page titles", () => {
  // These tests only check the HTML the server sends, so they run without
  // a browser and only once instead of once per browser project.
  test.skip(
    ({ browserName }) => browserName !== "chromium",
    "static HTML checks don't depend on the browser",
  );

  relevantRoutes.forEach((route) => {
    test(`${route.path} has correct title`, async ({ request }) => {
      const document = await getDocument(request, route.path);
      expect(document.title).toBe(getTitle(route.title));
    });
  });
});

test("the staging environment page should have a special marker", async ({
  page,
}) => {
  await page.goto(home.path);
  const bannerText = "Offizielle Website – Bundesrepublik Deutschland";
  const banner = page.getByText(bannerText);
  const expectedText = isProduction
    ? bannerText
    : `${bannerText} (${stage.toUpperCase()})`;

  await expect(banner).toHaveText(expectedText);
});

test("staging-only pages are not accessible in production", async ({
  page,
}) => {
  test.skip(!isProduction, "this test only targets production");
  await page.goto(staging.path);
  await expect(page).toHaveTitle(TITLE_404);
});

test("staging-only pages are accessible in staging", async ({ page }) => {
  test.skip(!isStaging, "this test only targets staging");
  await page.goto(staging.path);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Staging");
});

test("the 404 page is served with the correct status code", async ({
  page,
}) => {
  test.skip(
    !process.env.PLAYWRIGHT_USE_DOCKER,
    "the status code is set by nginx, which only runs in the Docker image",
  );
  const response = await page.request.get("/404");
  const status = response.status();
  expect(status).toBe(404);
});
