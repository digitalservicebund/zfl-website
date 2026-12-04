<!--
  A filter with one answer: a pill button that opens a list of options below
  it (disclosure pattern). Picking an option applies it and closes the list.
  The pill shows the selected option and is filled while one is selected.
  Closes on Escape, a click outside or when the focus leaves it.
-->
<script lang="ts" generics="Value extends string">
  import IconExpandMore from "~icons/ic/round-expand-more";

  interface Props {
    label: string;
    /** First option, for no filter, e.g. "Alle Ressorts" */
    allLabel: string;
    options: readonly { value: Value; label: string }[];
    /** "" if no option is selected */
    value: Value | "";
  }

  let { label, allLabel, options, value = $bindable() }: Props = $props();

  const panelId = $props.id();
  const selectedLabel = $derived(
    options.find((option) => option.value === value)?.label,
  );
  let open = $state(false);
  let root = $state<HTMLDivElement>();
  let button = $state<HTMLButtonElement>();

  function close({ focusButton = false } = {}) {
    open = false;
    if (focusButton) button?.focus();
  }

  function pick(option: Value | "") {
    value = option;
    close({ focusButton: true });
  }

  function handleKeydown(event: KeyboardEvent) {
    if (open && event.key === "Escape" && root?.contains(event.target as Node))
      close({ focusButton: true });
  }

  function handleClick(event: MouseEvent) {
    if (open && !root?.contains(event.target as Node)) close();
  }

  // Only when the focus moves to another element (Tab); clicks outside are
  // handled above.
  function handleFocusout(event: FocusEvent) {
    const next = event.relatedTarget as Node | null;
    if (next && !root?.contains(next)) close();
  }
</script>

<svelte:document onkeydown={handleKeydown} onclick={handleClick} />

{#snippet optionButton(option: Value | "", text: string)}
  <li>
    <button
      type="button"
      class="flex w-full cursor-pointer items-center gap-8 py-8 pr-24 pl-16 text-left whitespace-nowrap hover:bg-(--kern-color-action-state-indicator-tint-hover-opacity) focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-(--kern-color-action-focus-default)"
      aria-pressed={value === option}
      onclick={() => pick(option)}
    >
      <span
        class={[
          "kern-icon kern-icon--check",
          value === option ? "visible" : "invisible",
        ]}
        aria-hidden="true"
      ></span>
      <span class="kern-body py-0">{text}</span>
    </button>
  </li>
{/snippet}

<div bind:this={root} class="relative" onfocusout={handleFocusout}>
  <button
    bind:this={button}
    type="button"
    class={[
      // .kern-label takes its color from the contextual text color. Gap and
      // right padding are smaller than on the left to make up for the
      // chevron's built-in whitespace (~6px per side), so it looks balanced.
      "kern-label inline-flex min-h-40 cursor-pointer items-center gap-4 rounded-full border border-(--kern-color-action-default) py-8 pr-10 pl-16 whitespace-nowrap [--kern-color-layout-text-default-contextual:var(--kern-color-action-default)]",
      "hover:bg-(--kern-color-action-state-indicator-tint-hover-opacity) focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-(--kern-color-action-focus-default)",
      value !== "" &&
        "bg-(--kern-color-action-state-indicator-tint-active-opacity)",
    ]}
    aria-expanded={open}
    aria-controls={panelId}
    onclick={() => (open = !open)}
  >
    {selectedLabel ? `${label}: ${selectedLabel}` : label}
    <IconExpandMore
      class={["size-24 transition-transform", open && "rotate-180"]}
      aria-hidden="true"
    />
  </button>
  <ul
    id={panelId}
    hidden={!open}
    aria-label={label}
    class="list-unstyled absolute top-full left-0 z-20 mt-4 max-h-[70vh] min-w-full overflow-y-auto rounded-(--kern-metric-border-radius-small) border-(length:--kern-metric-border-width-default) border-(--kern-color-layout-text-default) bg-(--kern-color-layout-background-default) py-8"
  >
    {@render optionButton("", allLabel)}
    {#each options as option (option.value)}
      {@render optionButton(option.value, option.label)}
    {/each}
  </ul>
</div>
