<script lang="ts">
  import { tick, untrack, type Snippet } from "svelte";
  import { SvelteMap } from "svelte/reactivity";
  import { diagramNodeKey } from "./_diagramDiff.ts";
  import IconZoomIn from "~icons/ic/outline-plus";
  import IconZoomOut from "~icons/ic/outline-minus";
  import IconRotate from "~icons/ic/outline-rotate-90-degrees-cw";

  interface Props {
    svg: string;
    title?: string;
    onFlip?: () => void;
    // Keeps zoom and scroll position when the svg changes instead of fitting
    // the new diagram, e.g. after a small edit
    keepView?: boolean;
    topLeft?: Snippet;
    topRight?: Snippet;
    bottomRight?: Snippet;
    // Called with the diagram's SVG element whenever a new svg is in the
    // DOM, e.g. to read computed styles from it
    onRender?: (svgEl: SVGSVGElement) => void;
    // Whether the node with this ID (from the Mermaid source) has details.
    // Those nodes become clickable and open `nodePopover` next to them.
    hasNodeDetails?: (key: string) => boolean;
    nodePopover?: Snippet<[NodePopoverContext]>;
    // IDs of nodes to highlight; everything else is dimmed. Undefined shows
    // the diagram as usual.
    highlightedNodes?: ReadonlySet<string>;
  }

  type NodePopoverContext = {
    key: string;
    label: string;
    close: () => void;
  };

  let {
    svg,
    title = "Visualisierung",
    onFlip,
    keepView = false,
    topLeft,
    topRight,
    bottomRight,
    onRender,
    hasNodeDetails,
    nodePopover,
    highlightedNodes,
  }: Props = $props();

  const PINCH_SENSITIVITY = 2;
  const WHEEL_ZOOM_SENSITIVITY = 0.012;
  const MIN_SCALE = 0.2;
  const MAX_SCALE = 8;
  // Upper bound for the initial fit, so small diagrams aren't blown up.
  const MAX_INITIAL_SCALE = 1;
  // Share of the viewport's width the diagram fills when fitted to it.
  const FIT_MARGIN = 0.9;
  // Space kept between the canvas edge and the diagram when it opens. The top
  // one clears the row of buttons in the top right corner.
  const START_MARGIN = 24;
  const START_MARGIN_TOP = 88;
  // Extra scrollable margin around the diagram, as a fraction of its own
  // size on each side, so there's room to freely scroll/drag past its edges.
  const PADDING_RATIO = 0.5;
  // A press that moves less than this is a click, not a drag
  const CLICK_TOLERANCE = 4;
  const POPOVER_WIDTH = 384;
  const POPOVER_GAP = 12;
  const POPOVER_MARGIN = 16;

  let rootEl: HTMLDivElement | undefined = $state();
  let canvasEl: HTMLDivElement | undefined = $state();
  let popoverEl: HTMLDivElement | undefined = $state();
  let contentEl: HTMLDivElement | undefined = $state();
  let sizerEl: HTMLDivElement | undefined = $state();

  let scale = $state(1);
  // Unscaled size of the diagram, measured once per svg so zoom can resize
  // the sizer synchronously instead of round-tripping through the DOM
  // (which raced under fast, repeated pinch/scroll updates).
  let naturalWidth = 0;
  let naturalHeight = 0;

  let dragOrigin: {
    x: number;
    y: number;
    scrollLeft: number;
    scrollTop: number;
  } | null = null;
  const pointers = new SvelteMap<number, { x: number; y: number }>();
  let pinchDistance: number | null = null;
  let press: { x: number; y: number; node: Element | undefined } | null = null;

  let selectedNode:
    { key: string; label: string; element: SVGGElement } | undefined = $state();
  let popoverPosition = $state({ left: 0, top: 0 });

  // Node to keep in place across a kept-view update, with its screen
  // position in the previous render
  let viewAnchor: { key: string; x: number; y: number } | undefined;

  // The diagram's center on screen and the canvas size it was recorded at, to
  // keep the diagram in place when the canvas is resized
  let lastView:
    { x: number; y: number; width: number; height: number } | undefined;

  // Runs before the new svg replaces the old one in the DOM
  $effect.pre(() => {
    void svg;
    viewAnchor = untrack(() => keepView) ? nodeNearestCenter() : undefined;
  });

  $effect(() => {
    if (!svg) return;
    if (viewAnchor) keepViewAt(viewAnchor);
    else resetView();
  });

  $effect(() => {
    if (!svg) return;
    const isInteractive = hasNodeDetails;
    untrack(() => {
      selectedNode = undefined;
      if (!contentEl || !isInteractive) return;
      for (const node of contentEl.querySelectorAll<SVGGElement>("g.node")) {
        const key = diagramNodeKey(node);
        if (!key || !isInteractive(key)) continue;
        node.classList.add("node-interactive");
        node.setAttribute("tabindex", "0");
        node.setAttribute("role", "button");
        node.setAttribute("aria-haspopup", "dialog");
        node.setAttribute("aria-label", `${nodeLabel(node)}: Details anzeigen`);
      }
    });
  });

  // Runs again after every render, as {@html} replaces the nodes
  $effect(() => {
    if (!svg || !contentEl) return;
    contentEl.toggleAttribute("data-highlight", highlightedNodes !== undefined);
    for (const node of contentEl.querySelectorAll<SVGGElement>("g.node")) {
      const key = diagramNodeKey(node);
      node.classList.toggle(
        "node-highlighted",
        key !== undefined && highlightedNodes?.has(key) === true,
      );
    }
  });

  // Follows the node while zooming
  $effect(() => {
    void scale;
    if (selectedNode) untrack(positionPopover);
  });

  $effect(() => {
    if (!svg || !onRender) return;
    const svgEl = contentEl?.querySelector("svg");
    if (svgEl) untrack(() => onRender(svgEl));
  });

  // Keeps the diagram where it is on screen when the canvas grows or shrinks,
  // e.g. when the sidebar is toggled. Resize observers run before paint, so
  // the correction is never visible.
  $effect(() => {
    if (!canvasEl) return;
    const observer = new ResizeObserver(onResize);
    observer.observe(canvasEl);
    return () => observer.disconnect();
  });

  function recordView() {
    if (!canvasEl || !sizerEl) return;
    // The diagram is centered in the sizer and scaled around its center
    lastView = {
      ...rectCenter(sizerEl),
      width: canvasEl.clientWidth,
      height: canvasEl.clientHeight,
    };
  }

  function onResize() {
    if (!canvasEl || !sizerEl || !lastView || naturalWidth === 0) return;
    const { x, y } = lastView;
    applySizer(scale);
    const center = rectCenter(sizerEl);
    canvasEl.scrollLeft += center.x - x;
    canvasEl.scrollTop += center.y - y;
    // Not recordView: scroll positions get rounded, which would add up to a
    // visible drift over the many resizes of the sidebar's slide
    lastView = {
      x,
      y,
      width: canvasEl.clientWidth,
      height: canvasEl.clientHeight,
    };
    positionPopover();
  }

  function isAtLastView(): boolean {
    if (!sizerEl || !lastView) return false;
    const { x, y } = rectCenter(sizerEl);
    return Math.abs(x - lastView.x) < 1 && Math.abs(y - lastView.y) < 1;
  }

  function onScroll() {
    // A resize can clamp the scroll position. Ignore that until onResize has
    // restored the view, and its own correction, which is off by a rounding
    // error.
    if (
      canvasEl?.clientWidth === lastView?.width &&
      canvasEl?.clientHeight === lastView?.height &&
      !isAtLastView()
    ) {
      recordView();
    }
    positionPopover();
  }

  // Computes the sizer's dimensions for a given scale, along with the
  // content's (unpadded) dimensions at that scale. Compared against the
  // viewport size: otherwise, whenever the (padded) diagram is smaller than
  // the viewport, min-w-full/min-h-full below would clamp the sizer down to
  // exactly the viewport size, silently discarding the padding and leaving
  // no room to drag/scroll. That clamp means the sizer doesn't always scale
  // proportionally with `forScale` (it's capped at the viewport size), so
  // zoomAt below reasons in terms of these actual dimensions rather than
  // assuming a fixed ratio between old and new scale.
  function sizerDimensions(forScale: number) {
    if (!canvasEl) {
      return { contentWidth: 0, contentHeight: 0, width: 0, height: 0 };
    }
    const paddingMultiplier = 1 + 2 * PADDING_RATIO;
    const contentWidth = naturalWidth * forScale;
    const contentHeight = naturalHeight * forScale;
    return {
      contentWidth,
      contentHeight,
      width: Math.max(contentWidth, canvasEl.clientWidth) * paddingMultiplier,
      height:
        Math.max(contentHeight, canvasEl.clientHeight) * paddingMultiplier,
    };
  }

  // Resizes the sizer directly (bypassing Svelte's reactive DOM flush) so
  // zoomAt can apply it synchronously, in the same tick as the scroll
  // correction below. Without this, fast repeated pinch/wheel updates could
  // race: a later call would read scroll state before an earlier call's
  // (async) correction had landed, making the zoom drift off the cursor.
  function applySizer(forScale: number) {
    if (!sizerEl) return;
    const { width, height } = sizerDimensions(forScale);
    sizerEl.style.width = `${width}px`;
    sizerEl.style.height = `${height}px`;
    recordView();
  }

  function centerScroll() {
    if (!canvasEl) return;
    canvasEl.scrollLeft = (canvasEl.scrollWidth - canvasEl.clientWidth) / 2;
    canvasEl.scrollTop = (canvasEl.scrollHeight - canvasEl.clientHeight) / 2;
  }

  // Mermaid renders its SVG with width="100%" and a max-width of its natural
  // width, so a diagram wider than the viewport (typically LR) gets squeezed
  // to the viewport width, making it look much smaller than a TD one at the
  // same scale. Pinning the SVG to its natural (viewBox) size makes scale
  // mean the same for every diagram.
  function pinSvgSize() {
    const svgEl = contentEl?.querySelector("svg");
    if (!svgEl) return;
    const { width, height } = svgEl.viewBox.baseVal;
    if (!width || !height) return;
    svgEl.style.maxWidth = "none";
    svgEl.setAttribute("width", `${width}`);
    svgEl.setAttribute("height", `${height}`);
  }

  // Fits the diagram's cross axis to the viewport (width for tall TD
  // diagrams, height for wide LR ones), leaving the flow direction to
  // scroll through. Fitting both axes would shrink long diagrams to an
  // unreadable size.
  function initialScale(): number {
    if (!canvasEl || naturalWidth === 0 || naturalHeight === 0) return 1;
    const fitWidth = (canvasEl.clientWidth * FIT_MARGIN) / naturalWidth;
    const fitHeight =
      (canvasEl.clientHeight - START_MARGIN_TOP - START_MARGIN) / naturalHeight;
    return Math.min(Math.max(fitWidth, fitHeight), MAX_INITIAL_SCALE);
  }

  function rectCenter(element: Element): { x: number; y: number } {
    const rect = element.getBoundingClientRect();
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  }

  function nodeNearestCenter() {
    if (!contentEl) return undefined;
    const center = viewerCenter();
    let nearest: { key: string; x: number; y: number } | undefined;
    let nearestDistance = Infinity;
    for (const node of contentEl.querySelectorAll("g.node")) {
      const key = diagramNodeKey(node);
      if (!key) continue;
      const { x, y } = rectCenter(node);
      const distance = Math.hypot(x - center.x, y - center.y);
      if (distance < nearestDistance) {
        nearest = { key, x, y };
        nearestDistance = distance;
      }
    }
    return nearest;
  }

  // Keeps the scale and scrolls so the anchor node sits where it was, which
  // stays stable even when an edit shifts the layout around it. If the node
  // is gone, the scroll position just stays as it is.
  function keepViewAt(anchor: { key: string; x: number; y: number }) {
    if (!canvasEl || !contentEl) return;
    pinSvgSize();
    // Layout size, unaffected by the scale transform
    naturalWidth = contentEl.offsetWidth;
    naturalHeight = contentEl.offsetHeight;
    applySizer(scale);
    const node = [...contentEl.querySelectorAll("g.node")].find(
      (element) => diagramNodeKey(element) === anchor.key,
    );
    if (!node) return;
    const { x, y } = rectCenter(node);
    canvasEl.scrollLeft += x - anchor.x;
    canvasEl.scrollTop += y - anchor.y;
  }

  async function resetView() {
    scale = 1;
    await tick();
    if (!canvasEl || !contentEl) return;
    pinSvgSize();
    // Measured at scale 1, so this rect is the diagram's unscaled size.
    const rect = contentEl.getBoundingClientRect();
    naturalWidth = rect.width;
    naturalHeight = rect.height;
    scale = clampScale(initialScale());
    applySizer(scale);
    await tick();
    centerScroll();
    scrollToStart();
  }

  // Diagrams longer than the viewport open at the start of their flow (top
  // for TD, left for LR) instead of in the middle, so readers see where the
  // process begins. The cross axis stays centered, except that the diagram
  // always starts below the buttons at the top.
  function scrollToStart() {
    if (!canvasEl || !contentEl) return;
    const canvasRect = canvasEl.getBoundingClientRect();
    const contentRect = contentEl.getBoundingClientRect();
    const top = contentRect.top - canvasRect.top;
    if (top < START_MARGIN_TOP) canvasEl.scrollTop += top - START_MARGIN_TOP;
    if (contentRect.width > canvasRect.width) {
      canvasEl.scrollLeft += contentRect.left - canvasRect.left - START_MARGIN;
    }
  }

  // The bold part if there is one (e.g. an actor's name above its role),
  // otherwise the whole label, its lines joined with spaces
  function nodeLabel(node: Element): string {
    const clone = node.cloneNode(true) as Element;
    for (const br of clone.querySelectorAll("br")) br.replaceWith(" ");
    const text = (clone.querySelector("b, strong") ?? clone).textContent;
    return text?.replaceAll(/\s+/g, " ").trim() ?? "";
  }

  function interactiveNodeAt(
    target: EventTarget | null,
  ): SVGGElement | undefined {
    if (!(target instanceof Element)) return undefined;
    return target.closest<SVGGElement>("g.node.node-interactive") ?? undefined;
  }

  async function openNode(node: SVGGElement) {
    const key = diagramNodeKey(node);
    if (!key) return;
    selectedNode?.element.classList.remove("node-selected");
    node.classList.add("node-selected");
    node.setAttribute("aria-expanded", "true");
    selectedNode = { key, label: nodeLabel(node), element: node };
    await tick();
    positionPopover();
  }

  function closeNode({ restoreFocus = false } = {}) {
    if (!selectedNode) return;
    const { element } = selectedNode;
    element.classList.remove("node-selected");
    element.removeAttribute("aria-expanded");
    selectedNode = undefined;
    if (restoreFocus) element.focus();
  }

  // Next to the node, on its right if there's room, else on its left; kept
  // inside the viewer
  function positionPopover() {
    if (!selectedNode || !rootEl) return;
    const root = rootEl.getBoundingClientRect();
    const node = selectedNode.element.getBoundingClientRect();
    const height = popoverEl?.offsetHeight ?? 0;
    // Same as the popover's CSS width, which narrows it on small viewers
    const width = Math.min(POPOVER_WIDTH, root.width - 2 * POPOVER_MARGIN);

    let left = node.right - root.left + POPOVER_GAP;
    if (left + width > root.width - POPOVER_MARGIN) {
      left = node.left - root.left - POPOVER_GAP - width;
    }
    const maxLeft = root.width - width - POPOVER_MARGIN;
    const maxTop = root.height - height - POPOVER_MARGIN;
    popoverPosition = {
      left: Math.max(POPOVER_MARGIN, Math.min(left, maxLeft)),
      top: Math.max(POPOVER_MARGIN, Math.min(node.top - root.top, maxTop)),
    };
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === "Escape" && selectedNode) {
      event.preventDefault();
      closeNode({ restoreFocus: true });
      return;
    }
    if (event.key !== "Enter" && event.key !== " ") return;
    const node = interactiveNodeAt(event.target);
    if (!node) return;
    event.preventDefault();
    if (selectedNode?.element === node) closeNode();
    else void openNode(node);
  }

  function clampScale(value: number): number {
    return Math.min(Math.max(value, MIN_SCALE), MAX_SCALE);
  }

  // Zooms while keeping the content point under (clientX, clientY) fixed on
  // screen.
  function zoomAt(factor: number, clientX: number, clientY: number) {
    if (!canvasEl || naturalWidth === 0) return;
    const newScale = clampScale(scale * factor);
    if (newScale === scale) return;

    const rect = canvasEl.getBoundingClientRect();
    const localX = clientX - rect.left;
    const localY = clientY - rect.top;

    // Find which fraction of the (unpadded) content sits under the cursor,
    // in terms of the sizer's current geometry, then place that same
    // fraction under the cursor again using the new geometry. The sizer's
    // size isn't always proportional to scale (see sizerDimensions), so
    // this can't be done with a single scale factor applied to the scroll
    // offset directly.
    const before = sizerDimensions(scale);
    const beforeLeft = (before.width - before.contentWidth) / 2;
    const beforeTop = (before.height - before.contentHeight) / 2;
    const fracX =
      (canvasEl.scrollLeft + localX - beforeLeft) / before.contentWidth;
    const fracY =
      (canvasEl.scrollTop + localY - beforeTop) / before.contentHeight;

    const after = sizerDimensions(newScale);
    const afterLeft = (after.width - after.contentWidth) / 2;
    const afterTop = (after.height - after.contentHeight) / 2;

    scale = newScale;
    applySizer(newScale);
    canvasEl.scrollLeft = afterLeft + fracX * after.contentWidth - localX;
    canvasEl.scrollTop = afterTop + fracY * after.contentHeight - localY;
  }

  function viewerCenter(): { x: number; y: number } {
    return canvasEl ? rectCenter(canvasEl) : { x: 0, y: 0 };
  }

  function zoomIn() {
    const { x, y } = viewerCenter();
    zoomAt(1.25, x, y);
  }

  function zoomOut() {
    const { x, y } = viewerCenter();
    zoomAt(0.8, x, y);
  }

  function distance(
    a: { x: number; y: number },
    b: { x: number; y: number },
  ): number {
    return Math.hypot(a.x - b.x, a.y - b.y);
  }

  function midpoint(a: { x: number; y: number }, b: { x: number; y: number }) {
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
  }

  function onPointerDown(event: PointerEvent) {
    // Let clicks on links inside the SVG through untouched
    if ((event.target as HTMLElement).closest("a")) return;

    (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    press =
      pointers.size === 1
        ? {
            x: event.clientX,
            y: event.clientY,
            node: interactiveNodeAt(event.target),
          }
        : null;

    if (pointers.size === 2) {
      dragOrigin = null;
      const [a, b] = pointers.values();
      pinchDistance = distance(a, b);
    } else if (canvasEl) {
      dragOrigin = {
        x: event.clientX,
        y: event.clientY,
        scrollLeft: canvasEl.scrollLeft,
        scrollTop: canvasEl.scrollTop,
      };
    }
  }

  function onPointerMove(event: PointerEvent) {
    if (!pointers.has(event.pointerId)) return;
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (pointers.size === 2) {
      const [a, b] = pointers.values();
      const dist = distance(a, b);
      const mid = midpoint(a, b);
      if (pinchDistance) {
        const ratio = dist / pinchDistance;
        const dampedFactor = 1 + (ratio - 1) * PINCH_SENSITIVITY;
        zoomAt(dampedFactor, mid.x, mid.y);
      }
      pinchDistance = dist;
      return;
    }

    if (dragOrigin && canvasEl) {
      canvasEl.scrollLeft =
        dragOrigin.scrollLeft - (event.clientX - dragOrigin.x);
      canvasEl.scrollTop =
        dragOrigin.scrollTop - (event.clientY - dragOrigin.y);
    }
  }

  function onPointerUp(event: PointerEvent) {
    // Pointer capture retargets the event to the canvas, so the node comes
    // from the pointerdown
    if (
      press &&
      event.type === "pointerup" &&
      Math.hypot(event.clientX - press.x, event.clientY - press.y) <
        CLICK_TOLERANCE
    ) {
      const node = press.node;
      if (node instanceof SVGGElement && selectedNode?.element !== node) {
        void openNode(node);
      } else {
        closeNode();
      }
    }
    press = null;
    pointers.delete(event.pointerId);
    pinchDistance = null;
    if (pointers.size === 1 && canvasEl) {
      const [p] = pointers.values();
      dragOrigin = {
        x: p.x,
        y: p.y,
        scrollLeft: canvasEl.scrollLeft,
        scrollTop: canvasEl.scrollTop,
      };
    } else {
      dragOrigin = null;
    }
  }

  // Plain wheel/trackpad scroll is left alone so the browser scrolls the
  // canvas natively (both axes). Only Ctrl+wheel (trackpad pinch reports as
  // this) zooms.
  function onWheel(event: WheelEvent) {
    if (!event.ctrlKey) return;
    event.preventDefault();
    const factor = Math.exp(-event.deltaY * WHEEL_ZOOM_SENSITIVITY);
    zoomAt(factor, event.clientX, event.clientY);
  }
</script>

<!-- Visual-only label: screen readers get the button's aria-label instead -->
{#snippet tooltip(label: string)}
  <span
    aria-hidden="true"
    class="pointer-events-none absolute right-full top-1/2 mr-8 -translate-y-1/2 whitespace-nowrap rounded bg-gray-900 px-8 py-4 text-sm text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
  >
    {label}
  </span>
{/snippet}

<div
  bind:this={rootEl}
  class="relative flex h-full w-full flex-col overflow-hidden"
>
  {#if topLeft}
    <div class="absolute left-16 top-16 z-20 flex flex-col gap-8">
      {@render topLeft()}
    </div>
  {/if}

  <div class="absolute right-16 top-16 z-20 flex flex-col gap-8 items-end">
    {@render topRight?.()}
    <button
      type="button"
      class="group kern-btn kern-btn--secondary kern-btn--only-icon"
      onclick={zoomIn}
      aria-label="Vergrößern"
    >
      <IconZoomIn class="text-cosmic-blue-base text-xl" aria-hidden="true" />
      {@render tooltip("Vergrößern")}
    </button>
    <button
      type="button"
      class="group kern-btn kern-btn--secondary kern-btn--only-icon"
      onclick={zoomOut}
      aria-label="Verkleinern"
    >
      <IconZoomOut class="text-cosmic-blue-base text-xl" aria-hidden="true" />
      {@render tooltip("Verkleinern")}
    </button>
    {#if onFlip}
      <button
        type="button"
        class="group kern-btn kern-btn--secondary kern-btn--only-icon"
        onclick={onFlip}
        aria-label="Ausrichtung wechseln"
      >
        <IconRotate class="text-cosmic-blue-base text-xl" aria-hidden="true" />
        {@render tooltip("Ausrichtung wechseln")}
      </button>
    {/if}
  </div>

  {#if bottomRight}
    <!-- Spans the viewer's height so the content can grow upwards and scroll
         instead of overflowing; only the content itself takes pointer events
         so the canvas stays draggable around it -->
    <div
      class="pointer-events-none absolute inset-y-16 right-16 z-20 flex flex-col justify-end"
    >
      <div class="pointer-events-auto flex min-h-0 flex-col">
        {@render bottomRight()}
      </div>
    </div>
  {/if}

  <!-- Scrollable regions must be keyboard-focusable so the diagram can be
       scrolled with the arrow keys (WCAG 2.1.1, axe scrollable-region-focusable) -->
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <div
    bind:this={canvasEl}
    role="region"
    tabindex="0"
    aria-label={`${title}, verschiebbar per Ziehen oder Scrollen`}
    class="viewer-canvas h-full w-full touch-none select-none overflow-auto cursor-grab active:cursor-grabbing"
    onpointerdown={onPointerDown}
    onpointermove={onPointerMove}
    onpointerup={onPointerUp}
    onpointercancel={onPointerUp}
    onwheel={onWheel}
    onkeydown={onKeyDown}
    onscroll={onScroll}
  >
    <div
      bind:this={sizerEl}
      class="flex min-h-full min-w-full items-center justify-center"
    >
      <div
        bind:this={contentEl}
        class="inline-block"
        style={`transform: scale(${scale}); transform-origin: center;`}
      >
        <!-- eslint-disable-next-line svelte/no-at-html-tags -- svg comes from mermaid.render() on our own bundled .mmd sources, not user input -->
        {@html svg}
      </div>
    </div>
  </div>

  {#if selectedNode && nodePopover}
    <div
      bind:this={popoverEl}
      role="dialog"
      tabindex="-1"
      aria-label={selectedNode.label}
      onkeydown={onKeyDown}
      class="absolute z-30 overflow-y-auto rounded-sm bg-white shadow-md"
      style={`left: ${popoverPosition.left}px; top: ${popoverPosition.top}px; width: min(${POPOVER_WIDTH}px, 100% - ${2 * POPOVER_MARGIN}px); max-height: calc(100% - ${2 * POPOVER_MARGIN}px);`}
    >
      <!-- Padding not on the scroll container, so a sticky header sticks to its top -->
      <div
        class="p-16 wrap-break-word hyphens-auto [hyphenate-limit-chars:12_5_5]"
      >
        {@render nodePopover({
          key: selectedNode.key,
          label: selectedNode.label,
          close: () => closeNode({ restoreFocus: true }),
        })}
      </div>
    </div>
  {/if}
</div>

<style lang="postcss">
  @reference "@/styles/global.css";
  button {
    @apply hover:bg-lavender-200 border-none bg-white shadow-md;
  }

  /* Nodes and edges changed by a chat refinement (see _diagramDiff.ts):
     pulse a few times, then keep a subtle glow until the next change */
  .viewer-canvas :global(.diagram-changed) {
    animation: diagram-changed 1.2s ease-in-out 3 forwards;
  }

  @keyframes diagram-changed {
    0%,
    100% {
      filter: drop-shadow(0 0 3px var(--color-cosmic-blue-400));
    }
    50% {
      filter: drop-shadow(0 0 4px var(--color-cosmic-blue-base))
        drop-shadow(0 0 12px var(--color-cosmic-blue-base));
    }
  }

  .viewer-canvas :global(.node-interactive) {
    cursor: pointer;
  }

  /* Highlight of the nodes referencing a law: dims everything else */
  .viewer-canvas :global([data-highlight] g.node:not(.node-highlighted)),
  .viewer-canvas
    :global([data-highlight] :is(.edgePaths, .edgeLabels, .edgeLabel)) {
    opacity: 0.2;
    transition: opacity 0.2s;
  }

  .viewer-canvas
    :global([data-highlight] g.node-highlighted > :is(rect, path, polygon)) {
    stroke: var(--color-cosmic-blue-base) !important;
    stroke-width: 2.5px !important;
  }

  .viewer-canvas :global(.node-interactive:hover > :is(rect, path, polygon)),
  .viewer-canvas :global(.node-selected > :is(rect, path, polygon)) {
    stroke: var(--color-cosmic-blue-base) !important;
    stroke-width: 2.5px !important;
  }

  .viewer-canvas :global(.node-interactive:focus-visible) {
    outline: 3px solid var(--color-cosmic-blue-base);
    outline-offset: 4px;
  }

  @media (prefers-reduced-motion: reduce) {
    .viewer-canvas :global(.diagram-changed) {
      animation: none;
      filter: drop-shadow(0 0 3px var(--color-cosmic-blue-base));
    }
  }
</style>
