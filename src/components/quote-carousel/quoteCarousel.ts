const SWIPE_DISTANCE = 50;

const ARROW_KEY_OWNERS = [
  "audio",
  "video",
  "input",
  "textarea",
  "select",
  "[contenteditable]:not([contenteditable='false'])",
  "[role='grid']",
  "[role='listbox']",
  "[role='menu']",
  "[role='menubar']",
  "[role='radiogroup']",
  "[role='slider']",
  "[role='tablist']",
  "[role='tree']",
].join(", ");

type Direction = 1 | -1;

/**
 * Alpine.js component for QuoteCarousel.astro. Sets each slide's `data-state`
 * (`current`, `before` or `after`); CSS transitions do the animation.
 *
 * Register with: Alpine.data("quoteCarousel", quoteCarouselData)
 */
export function quoteCarouselData() {
  let slides: HTMLElement[] = [];
  let tablist: HTMLElement | null = null;
  let tabs: HTMLElement[] = [];
  const abortController = new AbortController();
  let intersectionObserver: IntersectionObserver | undefined;

  return {
    current: 0,
    announcement: "",

    setup(el: HTMLElement) {
      const track = el.querySelector<HTMLElement>(
        "[data-quote-carousel-track]",
      );
      if (!track) return;

      slides = Array.from(
        track.querySelectorAll<HTMLElement>("[data-quote-carousel-slide]"),
      );
      if (slides.length < 2) return;

      tablist = el.querySelector<HTMLElement>("[role='tablist']");
      tabs = Array.from(
        tablist?.querySelectorAll<HTMLElement>("[role='tab']") ?? [],
      );

      let inView = false;
      const options: IntersectionObserverInit = { threshold: 0.5 };
      const callback: IntersectionObserverCallback = ([entry]) => {
        inView = entry?.isIntersecting ?? false;
      };
      intersectionObserver = new IntersectionObserver(callback, options);
      intersectionObserver.observe(el);

      const { signal } = abortController;
      const onKeyDown = (event: KeyboardEvent) => {
        const focusedCarousel =
          event.target instanceof Element
            ? event.target.closest("[data-quote-carousel]")
            : null;
        if (focusedCarousel ? focusedCarousel !== el : !inView) return;
        if (event.defaultPrevented) return;
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
          return;
        }
        if (
          event.target instanceof Element &&
          event.target.closest(ARROW_KEY_OWNERS)
        ) {
          return;
        }
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          this.goToPrevious();
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          this.goToNext();
        }
      };
      window.addEventListener("keydown", onKeyDown, { signal });

      const viewport = track.parentElement!;
      let startX: number | null = null;
      const onPointerDown = (event: PointerEvent) => {
        if (event.pointerType !== "mouse") startX = event.clientX;
      };
      viewport.addEventListener("pointerdown", onPointerDown, { signal });

      const onPointerUp = (event: PointerEvent) => {
        if (startX === null) return;
        const distance = event.clientX - startX;
        startX = null;
        if (distance <= -SWIPE_DISTANCE) this.goToNext();
        else if (distance >= SWIPE_DISTANCE) this.goToPrevious();
      };
      viewport.addEventListener("pointerup", onPointerUp, { signal });

      const onPointerCancel = () => (startX = null);
      viewport.addEventListener("pointercancel", onPointerCancel, { signal });
    },

    show(index: number, direction: Direction) {
      const incoming = slides[index];
      const outgoing = slides[this.current];
      if (!incoming || !outgoing || incoming === outgoing) return;

      const text = incoming.querySelector("[data-quote-carousel-text]");
      if (!text || getComputedStyle(text).opacity === "0") {
        incoming.dataset.instant = "";
        incoming.dataset.state = direction === 1 ? "after" : "before";
        incoming.getBoundingClientRect();
        delete incoming.dataset.instant;
      }

      incoming.dataset.state = "current";
      outgoing.dataset.state = direction === 1 ? "before" : "after";
      incoming.inert = false;
      outgoing.inert = true;
      this.current = index;
      this.announcement = tablist?.contains(document.activeElement)
        ? ""
        : `Zitat ${index + 1} von ${slides.length}`;
    },

    goTo(index: number) {
      this.show(index, index > this.current ? 1 : -1);
    },

    goToPrevious() {
      this.show((this.current - 1 + slides.length) % slides.length, -1);
    },

    goToNext() {
      this.show((this.current + 1) % slides.length, 1);
    },

    onTabKeyDown(event: KeyboardEvent) {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
        return;
      }
      const actions: Partial<Record<string, () => void>> = {
        ArrowLeft: () => this.goToPrevious(),
        ArrowRight: () => this.goToNext(),
        Home: () => this.goTo(0),
        End: () => this.goTo(slides.length - 1),
      };
      const action = actions[event.key];
      if (!action) return;
      event.preventDefault();
      action();
      tabs[this.current]?.focus();
    },

    destroy() {
      abortController.abort();
      intersectionObserver?.disconnect();
    },
  };
}
