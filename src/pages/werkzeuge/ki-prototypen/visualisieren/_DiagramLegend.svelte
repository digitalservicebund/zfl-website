<script lang="ts">
  import type { LegendLane } from "./_diagramLegend.ts";
  import IconExpandLess from "~icons/ic/outline-expand-less";
  import IconExpandMore from "~icons/ic/outline-expand-more";
  import IconClick from "~icons/ic/outline-ads-click";

  let {
    lanes,
    showSymbols,
    showDetailsHint = false,
  }: {
    lanes: LegendLane[];
    showSymbols: boolean;
    // For diagrams whose nodes open details when clicked
    showDetailsHint?: boolean;
  } = $props();

  // An item is marked either by a node shape or by a color swatch
  type LegendItem = { id: string; label: string } & (
    | { shape: "terminal" | "step" | "decision" }
    | { fill: string; stroke: string }
  );

  // The three node shapes process diagrams (flowchart, swimlane) may use,
  // see the "Formen" convention in .claude/skills/gesetz-visualisieren/SKILL.md
  const symbols: LegendItem[] = [
    { id: "terminal", shape: "terminal", label: "Start / Ende" },
    { id: "step", shape: "step", label: "Schritt" },
    { id: "decision", shape: "decision", label: "Entscheidung" },
  ];

  const groups = $derived(
    [
      { title: "Symbole", items: showSymbols ? symbols : [] },
      { title: "Akteure", items: lanes },
    ].filter((group) => group.items.length > 0),
  );

  const panelId = $props.id();
  let isOpen = $state(false);
  let rootEl: HTMLDivElement | undefined = $state();
  let buttonEl: HTMLButtonElement | undefined = $state();

  function onWindowPointerDown(event: PointerEvent) {
    if (isOpen && !rootEl?.contains(event.target as Node)) isOpen = false;
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === "Escape" && isOpen) {
      isOpen = false;
      buttonEl?.focus();
    }
  }
</script>

<svelte:window onpointerdown={onWindowPointerDown} />

<!-- Column-reversed so the panel opens upwards while following the button
     in the DOM (and reading/tab order) -->
<div
  bind:this={rootEl}
  class="flex max-h-full min-h-0 w-280 flex-col-reverse gap-8"
  role="presentation"
  onkeydown={onKeyDown}
>
  <button
    bind:this={buttonEl}
    type="button"
    class="kern-btn kern-btn--secondary w-full justify-between border-none bg-white shadow-md hover:bg-lavender-200"
    aria-expanded={isOpen}
    aria-controls={panelId}
    onclick={() => (isOpen = !isOpen)}
  >
    <span class="kern-label">Legende</span>
    {#if isOpen}
      <IconExpandMore
        class="text-cosmic-blue-base text-xl"
        aria-hidden="true"
      />
    {:else}
      <IconExpandLess
        class="text-cosmic-blue-base text-xl"
        aria-hidden="true"
      />
    {/if}
  </button>
  <div
    id={panelId}
    class="min-h-0 overflow-auto rounded-sm bg-white p-16 shadow-md"
    hidden={!isOpen}
  >
    <div class="flex flex-col gap-16">
      {#if showDetailsHint}
        <p class="kern-body flex items-center gap-8">
          <span class="flex h-20 w-32 shrink-0 justify-center">
            <IconClick
              class="text-cosmic-blue-base text-xl"
              aria-hidden="true"
            />
          </span>
          anklicken für Details
        </p>
      {/if}
      {#each groups as group (group.title)}
        <div>
          <p class="kern-label kern-label--small mb-8">{group.title}</p>
          <ul class="list-unstyled flex flex-col gap-8">
            {#each group.items as item (item.id)}
              <li class="kern-body flex items-center gap-8">
                {#if "shape" in item}
                  <svg
                    class="h-20 w-32 shrink-0 fill-lavender-base stroke-cosmic-blue-base"
                    viewBox="0 0 32 20"
                    stroke-width="1.5"
                    aria-hidden="true"
                  >
                    {#if item.shape === "terminal"}
                      <rect x="1" y="3" width="30" height="14" rx="7" />
                    {:else if item.shape === "step"}
                      <rect x="1" y="3" width="30" height="14" />
                    {:else}
                      <polygon points="16,1 31,10 16,19 1,10" />
                    {/if}
                  </svg>
                {:else}
                  <span
                    class="mx-6 size-20 shrink-0 rounded-sm border-2"
                    style:background-color={item.fill}
                    style:border-color={item.stroke}
                    aria-hidden="true"
                  ></span>
                {/if}
                {item.label}
              </li>
            {/each}
          </ul>
        </div>
      {/each}
    </div>
  </div>
</div>
