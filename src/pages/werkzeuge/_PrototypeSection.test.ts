import trainingImage from "@/images/Trainings.jpg";
import { renderToDOM } from "@/utils/testUtils";
import { describe, expect, it } from "vitest";
import PrototypeSection from "./_PrototypeSection.astro";

const baseProps = {
  title: "Testprototyp",
  tagline: "Eine kurze Beschreibung.",
  image: trainingImage,
  imageAlt: "Screenshot des Testprototyps",
};

async function render(props: Record<string, unknown> = {}) {
  const { dom } = await renderToDOM(PrototypeSection, {
    props: { ...baseProps, ...props },
    slots: { default: "<p>Inhalt des Prototyps</p>" },
  });
  // The wrapper is a grid with two regions: the text (with the actions) and the media
  const wrapper = dom.body.firstElementChild!;
  const text = wrapper.querySelector(":scope > .text");
  const media = wrapper.querySelector(":scope > .media");
  const tile = media?.querySelector("button[popovertarget]");
  const links = [...(text?.querySelectorAll("a") ?? [])];
  return { dom, wrapper, text, media, tile, links };
}

const hasClass = (element: Element | null | undefined, className: string) =>
  element?.classList.contains(className) ?? false;

describe("PrototypeSection text", async () => {
  const { text } = await render();

  it("shows the title as h3 and the tagline", () => {
    expect(text?.querySelector("h3")?.textContent).toBe(baseProps.title);
    expect(text?.querySelector("em")?.textContent).toBe(baseProps.tagline);
  });

  it("renders the slot content", () => {
    expect(text?.textContent).toContain("Inhalt des Prototyps");
  });
});

describe("PrototypeSection actions", () => {
  it("links to a contact email with the title as subject", async () => {
    const { links } = await render();
    const contactLink = links.find((link) =>
      link.textContent?.includes("Sprechen Sie uns an"),
    );
    const href = contactLink?.getAttribute("href") ?? "";
    expect(href.startsWith("mailto:")).toBe(true);
    expect(decodeURIComponent(href)).toContain(
      `subject=Interesse an: ${baseProps.title}`,
    );
  });

  it("has no prototype link without prototypeHref", async () => {
    const { links } = await render();
    expect(links).toHaveLength(1);
    expect(links[0]?.textContent).not.toContain("Zum Online-Prototypen");
  });
});

describe("PrototypeSection prototype link", async () => {
  // Prototypes are internal routes
  const href = "/werkzeuge/ki-prototypen/pflichten";
  const { links } = await render({ prototypeHref: href });
  const link = links.find((link) => link.getAttribute("href") === href);

  it("links to prototypeHref", () => {
    expect(link?.textContent?.trim()).toBe("Zum Online-Prototypen");
  });
});

describe("PrototypeSection image", () => {
  it("renders the image as a zoomable tile", async () => {
    const { dom, tile } = await render();
    expect(tile?.getAttribute("aria-label")).toBe(
      `Bild vergrößern: ${baseProps.imageAlt}`,
    );
    expect(
      tile?.querySelector(`img[alt="${baseProps.imageAlt}"]`),
    ).toBeTruthy();
    expect(
      dom.getElementById(tile?.getAttribute("popovertarget") ?? ""),
    ).toBeTruthy();
  });

  it("uses the blue tile by default", async () => {
    const { tile } = await render();
    expect(hasClass(tile, "bg-darkblue-150")).toBe(true);
  });

  it("uses the tile color from look", async () => {
    const { tile } = await render({ look: "green" });
    expect(hasClass(tile, "bg-green-050")).toBe(true);
    expect(hasClass(tile, "bg-darkblue-150")).toBe(false);
  });
});

/*
  jsdom doesn't apply CSS, so these tests check the markup the grid
  relies on, not the rendered positions. The grid areas in the
  component's <style> place the regions; the reversed class swaps them.
*/
describe("PrototypeSection layout", () => {
  for (const reversed of [false, true]) {
    describe(`with reversed: ${reversed}`, async () => {
      const { wrapper, text, media } = await render({ reversed });

      it("has only the text and the media as grid items, in reading order", () => {
        expect([...wrapper.children]).toEqual([text, media]);
      });

      it("gives the grid items the scope of the component's <style>", () => {
        // Scoped selectors like `.media` only match with the scope attribute
        const scope = wrapper
          .getAttributeNames()
          .find((name: string) => name.startsWith("data-astro-cid-"));
        expect(scope).toBeDefined();
        expect(text?.hasAttribute(scope!)).toBe(true);
        expect(media?.hasAttribute(scope!)).toBe(true);
      });

      it(`${reversed ? "sets" : "does not set"} the reversed class`, () => {
        expect(hasClass(wrapper, "prototype")).toBe(true);
        expect(hasClass(wrapper, "reversed")).toBe(reversed);
      });
    });
  }
});
