/// <reference types="vitest/config" />
import { getContainerRenderer } from "@astrojs/svelte/container-renderer";
import { playwright } from "@vitest/browser-playwright";
import { getViteConfig } from "astro/config";
import {
  type ContainerRenderOptions,
  experimental_AstroContainer as AstroContainer,
} from "astro/container";
import { isRunnableDevEnvironment } from "vite";
import type { BrowserCommand } from "vitest/node";
import { baseUrl } from "./vitest.config.ts";

const renderAstro: BrowserCommand<
  [path: string, options?: ContainerRenderOptions]
> = async ({ project }, path, options) => {
  const ssr = project.vite.environments.ssr;
  const load = (id: string) =>
    isRunnableDevEnvironment(ssr)
      ? ssr.runner.import(id)
      : project.vite.ssrLoadModule(id);
  const module = await load(path);
  const container = await AstroContainer.create();
  // For Svelte components, e.g. the icons from unplugin-icons
  const svelte = getContainerRenderer();
  container.addServerRenderer({
    name: svelte.name,
    renderer: (await load(svelte.serverEntrypoint.toString())).default,
  });
  return container.renderToString(module.default, options);
};

export default getViteConfig(
  {
    test: {
      include: ["**/*.browser.test.{ts,tsx}"],
      browser: {
        enabled: true,
        headless: true,
        provider: playwright(),
        instances: [{ browser: "chromium" }],
        commands: { renderAstro },
      },
    },
  },
  {
    site: baseUrl,
    trailingSlash: "always",
  },
);
