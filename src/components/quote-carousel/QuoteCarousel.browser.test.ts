import "@/styles/global.css";
import Alpine from "alpinejs";
import type { ContainerRenderOptions } from "astro/container";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { commands, userEvent } from "vitest/browser";
import { quoteCarouselData } from "./quoteCarousel";

// Defined in vitest.browser.config.
declare module "vitest/browser" {
  interface BrowserCommands {
    renderAstro: (
      path: string,
      options?: ContainerRenderOptions,
    ) => Promise<string>;
  }
}

/*
 * Runs the carousel with Alpine and the site's CSS, so the markup, the Alpine
 * bindings, quoteCarousel.ts and the focus styles are tested together.
 */

const quotes = [
  { text: "Erstes Zitat", source: "Person A" },
  { text: "Zweites Zitat", source: "Person B" },
  { text: "Drittes Zitat", source: "Person C" },
];

const nextFrame = () =>
  new Promise((resolve) => requestAnimationFrame(() => resolve(undefined)));

/**
 * Renders the carousel, optionally below `before` (e.g. a spacer that pushes
 * it out of view), and waits for Alpine and the IntersectionObserver.
 */
async function mount(props = { label: "Zitate", quotes }, before = "") {
  return (await mountMany(1, props, before))[0]!;
}

/**
 * Renders `count` carousels one after the other. They share their ids, which
 * doesn't matter for the tests that use more than one.
 */
async function mountMany(
  count: number,
  props = { label: "Zitate", quotes },
  before = "",
) {
  const html = await commands.renderAstro(
    "/src/components/quote-carousel/QuoteCarousel.astro",
    { props },
  );
  document.body.innerHTML = before + html.repeat(count);
  // Alpine picks up the new elements through its MutationObserver
  await nextFrame();
  await nextFrame();
  return Array.from(
    document.querySelectorAll<HTMLElement>("[data-quote-carousel]"),
  );
}

const slides = (root: HTMLElement) =>
  Array.from(root.querySelectorAll<HTMLElement>("[data-quote-carousel-slide]"));
const tabs = (root: HTMLElement) =>
  Array.from(root.querySelectorAll<HTMLElement>("[role='tab']"));
const button = (root: HTMLElement, name: string) =>
  root.querySelector<HTMLButtonElement>(`button[aria-label='${name}']`)!;
const text = (slide: HTMLElement | undefined) =>
  slide!.querySelector<HTMLElement>("[data-quote-carousel-text]")!;
const announcement = (root: HTMLElement) =>
  root.querySelector("[aria-live]")?.textContent;

/** Checks that only the slide at `index` is shown and its tab selected. */
async function expectShown(root: HTMLElement, index: number) {
  // Alpine updates the bindings asynchronously
  await Alpine.nextTick();
  slides(root).forEach((slide, i) => {
    expect(slide.dataset.state === "current", `slide ${i} shown`).toBe(
      i === index,
    );
    expect(slide.inert, `slide ${i} inert`).toBe(i !== index);
  });
  tabs(root).forEach((tab, i) => {
    expect(tab.getAttribute("aria-selected"), `tab ${i}`).toBe(
      String(i === index),
    );
    // Roving tabindex: only the selected tab is a Tab stop
    expect(tab.getAttribute("tabindex"), `tab ${i}`).toBe(
      i === index ? null : "-1",
    );
  });
}

/** Horizontal offset a slide's text starts its transition from. */
const startOffset = (slide: HTMLElement | undefined) =>
  parseFloat(getComputedStyle(text(slide)).translate) || 0;

function swipe(
  target: Element,
  from: number,
  to: number,
  pointerType = "touch",
) {
  target.dispatchEvent(
    new PointerEvent("pointerdown", {
      bubbles: true,
      pointerType,
      clientX: from,
    }),
  );
  target.dispatchEvent(
    new PointerEvent("pointerup", { bubbles: true, pointerType, clientX: to }),
  );
}

const blur = () => (document.activeElement as HTMLElement | null)?.blur();

beforeAll(() => {
  Alpine.data("quoteCarousel", quoteCarouselData);
  Alpine.start();
});

afterEach(async () => {
  document.body.innerHTML = "";
  await nextFrame();
});

describe("initial state", () => {
  it("shows the first quote", async () => {
    const root = await mount();
    await expectShown(root, 0);
    expect(announcement(root)).toBe("");
  });

  it("links each tab to its slide", async () => {
    const root = await mount();
    tabs(root).forEach((tab, i) => {
      expect(tab.getAttribute("aria-controls")).toBe(slides(root)[i]?.id);
    });
  });

  it("shows a single quote without controls", async () => {
    const root = await mount({ label: "Zitat", quotes: quotes.slice(0, 1) });
    expect(root.querySelectorAll("button")).toHaveLength(0);
    expect(root.querySelector("[role='tablist']")).toBeNull();
    expect(slides(root)[0]?.getAttribute("role")).toBe("group");
  });
});

describe("arrow buttons", () => {
  it("show the next quote and announce it", async () => {
    const root = await mount();
    button(root, "Nächstes Zitat").click();
    await expectShown(root, 1);
    expect(announcement(root)).toBe("Zitat 2 von 3");
  });

  it("wrap around from the first quote to the last, coming in from the left", async () => {
    const root = await mount();
    button(root, "Vorheriges Zitat").click();
    await expectShown(root, 2);
    // The last quote waited on the right, it's moved to the left first
    expect(startOffset(slides(root)[2])).toBeLessThan(0);
  });

  it("wrap around from the last quote to the first, coming in from the right", async () => {
    const root = await mount();
    const next = button(root, "Nächstes Zitat");
    next.click();
    next.click();
    // The first quote has left to the left
    await expect
      .poll(() => getComputedStyle(text(slides(root)[0])).opacity)
      .toBe("0");

    next.click();
    await expectShown(root, 0);
    expect(startOffset(slides(root)[0])).toBeGreaterThan(0);
  });
});

describe("tabs", () => {
  it("show the quote of a clicked tab", async () => {
    const root = await mount();
    tabs(root)[2]?.click();
    await expectShown(root, 2);
  });

  it("are a single Tab stop", async () => {
    const root = await mount();
    button(root, "Nächstes Zitat").focus();
    await userEvent.tab();
    expect(document.activeElement).toBe(tabs(root)[0]);
    await userEvent.tab();
    expect(tabs(root)).not.toContain(document.activeElement);
  });

  it("move with the arrow keys, Home and End, and focus follows", async () => {
    const root = await mount();
    const [first, second, third] = tabs(root);
    first?.focus();

    const steps: [string, number, HTMLElement | undefined][] = [
      ["{ArrowRight}", 1, second],
      ["{End}", 2, third],
      ["{ArrowRight}", 0, first],
      ["{ArrowLeft}", 2, third],
      ["{Home}", 0, first],
    ];
    for (const [key, index, tab] of steps) {
      await userEvent.keyboard(key);
      await expectShown(root, index);
      expect(document.activeElement, key).toBe(tab);
    }
  });

  it("don't announce the change, the focused tab is announced already", async () => {
    const root = await mount();
    tabs(root)[0]?.focus();
    await userEvent.keyboard("{ArrowRight}");
    await Alpine.nextTick();
    expect(announcement(root)).toBe("");
  });

  it("show the focus ring around the tablist, not the tab", async () => {
    const root = await mount();
    button(root, "Nächstes Zitat").focus();
    await userEvent.tab();

    const tablist = root.querySelector("[role='tablist']")!;
    expect(getComputedStyle(tablist)).toMatchObject({
      outlineStyle: "solid",
      outlineWidth: "2px",
    });
    expect(getComputedStyle(tabs(root)[0]!).outlineStyle).toBe("none");
  });
});

describe("arrow keys on the page", () => {
  it("change the quote while the carousel is in view", async () => {
    const root = await mount();
    blur();
    await userEvent.keyboard("{ArrowRight}");
    await expectShown(root, 1);
    await userEvent.keyboard("{ArrowLeft}");
    await expectShown(root, 0);
  });

  it("do nothing while the carousel is out of view", async () => {
    const root = await mount(undefined, "<div style='height: 300vh'></div>");
    blur();
    await userEvent.keyboard("{ArrowRight}");
    await expectShown(root, 0);
  });

  it("are left to elements that use them, e.g. a text field", async () => {
    const root = await mount();
    const input = document.createElement("input");
    document.body.append(input);
    input.focus();
    await userEvent.keyboard("{ArrowRight}");
    await expectShown(root, 0);
  });

  it("do nothing with a modifier", async () => {
    const root = await mount();
    blur();
    await userEvent.keyboard("{Shift>}{ArrowRight}{/Shift}");
    await expectShown(root, 0);
  });

  it("change only the first of several carousels in view", async () => {
    const [first, second] = await mountMany(2);
    blur();
    await userEvent.keyboard("{ArrowRight}");
    await expectShown(first!, 1);
    await expectShown(second!, 0);
  });

  it("change the carousel that has focus", async () => {
    const [first, second] = await mountMany(2);
    button(second!, "Nächstes Zitat").focus();
    await userEvent.keyboard("{ArrowRight}");
    await expectShown(first!, 0);
    await expectShown(second!, 1);
  });
});

describe("swipe", () => {
  it("shows the next quote on a swipe to the left and back on one to the right", async () => {
    const root = await mount();
    const viewport = root.querySelector(
      "[data-quote-carousel-track]",
    )!.parentElement!;
    swipe(viewport, 200, 100);
    await expectShown(root, 1);
    swipe(viewport, 100, 200);
    await expectShown(root, 0);
  });

  it("ignores short moves", async () => {
    const root = await mount();
    const viewport = root.querySelector(
      "[data-quote-carousel-track]",
    )!.parentElement!;
    swipe(viewport, 200, 180);
    await expectShown(root, 0);
  });

  it("ignores the mouse, so text can be selected", async () => {
    const root = await mount();
    const viewport = root.querySelector(
      "[data-quote-carousel-track]",
    )!.parentElement!;
    swipe(viewport, 200, 100, "mouse");
    await expectShown(root, 0);
  });
});

describe("cleanup", () => {
  it("stops listening once the carousel is removed", async () => {
    const addEventListener = vi.spyOn(window, "addEventListener");
    const disconnect = vi.spyOn(IntersectionObserver.prototype, "disconnect");
    const root = await mount();
    const keydownOptions = addEventListener.mock.calls.find(
      ([type]) => type === "keydown",
    )?.[2] as AddEventListenerOptions | undefined;

    root.remove();
    await nextFrame();

    expect(keydownOptions?.signal?.aborted).toBe(true);
    expect(disconnect).toHaveBeenCalled();
    addEventListener.mockRestore();
    disconnect.mockRestore();
  });
});
