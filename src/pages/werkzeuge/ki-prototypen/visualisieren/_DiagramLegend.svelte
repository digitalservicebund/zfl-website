<script lang="ts">
  import type { LegendLane } from "./_diagramLegend.ts";
  import IconExpandLess from "~icons/ic/outline-expand-less";
  import IconExpandMore from "~icons/ic/outline-expand-more";

  let { lanes }: { lanes: LegendLane[] } = $props();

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
    <p class="kern-label kern-body--small mb-8">Akteure (Bahnen)</p>
    <ul class="list-unstyled flex flex-col gap-8">
      {#each lanes as lane (lane.id)}
        <li class="kern-body flex items-center gap-8">
          <span
            class="size-20 shrink-0 rounded-sm border-2"
            style:background-color={lane.fill}
            style:border-color={lane.stroke}
            aria-hidden="true"
          ></span>
          {lane.label}
        </li>
      {/each}
    </ul>
  </div>
</div>
