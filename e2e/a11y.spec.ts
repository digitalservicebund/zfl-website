import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { relevantRoutes } from "./utils/relevantRoutes";
import { waitForHydration } from "./utils/waitForHydration";

test.describe("a11y", () => {
  // axe checks the DOM and ARIA, which hardly differ between browsers, and
  // it's the slowest test, so it only runs once instead of once per browser
  test.skip(
    ({ browserName }) => browserName !== "chromium",
    "axe results don't depend on the browser",
  );

  relevantRoutes.forEach((route) => {
    test(`${route.path} should not have any automatically detectable accessibility issues`, async ({
      page,
    }) => {
      await page.goto(route.path);
      await waitForHydration(page);

      const accessibilityScanResults = await new AxeBuilder({
        page,
      }).analyze();
      expect(accessibilityScanResults.violations).toEqual([]);
    });
  });
});
