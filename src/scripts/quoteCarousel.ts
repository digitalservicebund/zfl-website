/** Horizontal distance in px a touch has to move to count as a swipe. */
const SWIPE_DISTANCE = 50;

/** Elements that use the arrow keys themselves, e.g. to move the cursor. */
const ARROW_KEY_OWNERS = [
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

/** 1: forward, the quotes move to the left. -1: back, they move right. */
type Direction = 1 | -1;

/**
 * Alpine.js component for QuoteCarousel.astro. Changes the shown slide when a
 * button or dot is clicked, on a swipe, or with the left and right arrow keys
 * while the carousel is in view (see x-init="setup($el)").
 *
 * Each slide has a `data-state`: `current` is shown, `before` and `after` are
 * faded out to the left or right. The CSS transitions on these states do the
 * animation, so a click during a transition just starts a new one from where
 * the slides are.
 *
 * Register with: Alpine.data("quoteCarousel", quoteCarouselData)
 */
export function quoteCarouselData() {
  // Kept outside the reactive state: Alpine doesn't need to track them
  let slides: HTMLElement[] = [];

  return {
    current: 0,

    setup(el: HTMLElement) {
      const track = el.querySelector<HTMLElement>("[data-carousel-track]");
      if (!track) return;
      slides = Array.from(
        track.querySelectorAll<HTMLElement>("[data-carousel-slide]"),
      );
      // Nothing to change with a single slide
      if (slides.length < 2) return;

      // Left and right arrow keys, while at least half the carousel is in
      // view. Not when another element uses the arrow keys (e.g. a text
      // field) or with a modifier key (e.g. Alt+Left to go back a page).
      let inView = false;
      new IntersectionObserver(
        ([entry]) => {
          inView = entry?.isIntersecting ?? false;
        },
        { threshold: 0.5 },
      ).observe(el);
      window.addEventListener("keydown", (event) => {
        if (!inView || event.defaultPrevented) return;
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
          this.previous();
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          this.next();
        }
      });

      // Swipe on touch screens. Not for the mouse, so text can be selected.
      const viewport = track.parentElement!;
      let startX: number | null = null;
      viewport.addEventListener("pointerdown", (event) => {
        if (event.pointerType !== "mouse") startX = event.clientX;
      });
      viewport.addEventListener("pointerup", (event) => {
        if (startX === null) return;
        const distance = event.clientX - startX;
        startX = null;
        if (distance <= -SWIPE_DISTANCE) this.next();
        else if (distance >= SWIPE_DISTANCE) this.previous();
      });
      viewport.addEventListener("pointercancel", () => {
        startX = null;
      });
    },

    /**
     * Fades the current slide out to one side and the slide at `index` in
     * from the other side.
     */
    show(index: number, direction: Direction) {
      const incoming = slides[index];
      const outgoing = slides[this.current];
      if (!incoming || !outgoing || incoming === outgoing) return;

      // Put the incoming slide on the side it comes from, without a
      // transition (data-instant). Not if its text is still visible, e.g.
      // when clicking back during a transition: then it turns around from
      // where it is.
      const text = incoming.querySelector("[data-carousel-text]");
      if (!text || getComputedStyle(text).opacity === "0") {
        incoming.dataset.instant = "";
        incoming.dataset.state = direction === 1 ? "after" : "before";
        // Apply the start position before the transitions are back on
        incoming.getBoundingClientRect();
        delete incoming.dataset.instant;
      }

      incoming.dataset.state = "current";
      outgoing.dataset.state = direction === 1 ? "before" : "after";
      // Only the shown slide is reachable for keyboard and screen readers
      incoming.inert = false;
      outgoing.inert = true;
      this.current = index;
    },

    /** Shows the slide at `index`, coming from the side it's on. */
    goTo(index: number) {
      this.show(index, index > this.current ? 1 : -1);
    },

    /** Shows the previous slide, also from the first to the last. */
    previous() {
      this.show((this.current - 1 + slides.length) % slides.length, -1);
    },

    /** Shows the next slide, also from the last to the first. */
    next() {
      this.show((this.current + 1) % slides.length, 1);
    },
  };
}
