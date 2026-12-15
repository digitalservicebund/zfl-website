import { expect, test } from "@playwright/test";
import { getDocument } from "./utils/getDocument";
import { relevantRoutes } from "./utils/relevantRoutes";

test.describe("anchor links", () => {
  // These tests only check the HTML the server sends, so they run without
  // a browser and only once instead of once per browser project.
  test.skip(
    ({ browserName }) => browserName !== "chromium",
    "static HTML checks don't depend on the browser",
  );

  relevantRoutes.forEach((route) => {
    test(`${route.path} has valid anchor links`, async ({ request }) => {
      const document = await getDocument(request, route.path);

      const brokenLinks = [...document.querySelectorAll("a[href^='#']")]
        .map((anchor) => ({
          href: anchor.getAttribute("href") ?? "",
          text: anchor.textContent?.trim(),
        }))
        .filter(({ href }) => href.length > 1)
        .filter(
          ({ href }) =>
            !document.getElementById(decodeURIComponent(href.slice(1))),
        )
        .map(({ href, text }) => `[${text}](${href})`);

      expect(brokenLinks).toEqual([]);
    });
  });
});
