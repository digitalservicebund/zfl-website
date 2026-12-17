<script lang="ts">
  import { tick } from "svelte";
  import { ZFL_EMAIL } from "@/config/constants";
  import type { LawOwner } from "@/content.config";
  import { mailto } from "@/utils/mailtoHelper";
  import {
    regulatoryPatternLabels,
    type RegulatoryPattern,
    type VisType,
  } from "./_types";
  import DiagramCard from "./_DiagramCard.svelte";
  import FilterPill from "./_FilterPill.svelte";
  import {
    filterDiagrams,
    hasActiveFilters,
    isSearchQuery,
    ownerOptions,
    patternOptions,
    searchDiagrams,
    type SearchEntry,
  } from "./_search.ts";

  interface Props {
    /** Listed in this order while there's no search term */
    entries: SearchEntry[];
  }

  let { entries }: Props = $props();

  const suggestionHref = mailto(
    ZFL_EMAIL.url,
    "Vorschlag für Gesetze visualisieren",
  );

  const PAGE_SIZE = 9;
  const DEBOUNCE_MS = 200;

  let input = $state("");
  let query = $state("");
  let pattern = $state<RegulatoryPattern | "">("");
  let owner = $state<LawOwner | "">("");
  let visType = $state<VisType | "">("");
  let limit = $state(PAGE_SIZE);
  let debounceTimer: ReturnType<typeof setTimeout> | undefined;
  let list = $state<HTMLUListElement>();
  let filterGroup = $state<HTMLDivElement>();

  const allPatterns = $derived(
    patternOptions(entries).map((value) => ({
      value,
      label: regulatoryPatternLabels[value],
    })),
  );
  const allOwners = $derived(
    ownerOptions(entries).map((value) => ({ value, label: value })),
  );
  const visTypeOptions = [
    { value: "flowchart", label: "Entscheidungsbaum" },
    { value: "swimlane", label: "Ablauf" },
    { value: "actors", label: "Akteure" },
  ] as const satisfies { value: VisType; label: string }[];
  const filters = $derived({ pattern, owner, visType });
  const active = $derived(isSearchQuery(query) || hasActiveFilters(filters));
  const results = $derived(
    searchDiagrams(filterDiagrams(entries, filters), query),
  );
  const visibleResults = $derived(results.slice(0, limit));

  function applyQuery() {
    clearTimeout(debounceTimer);
    query = input;
    limit = PAGE_SIZE;
  }

  function setPattern(value: RegulatoryPattern | "") {
    pattern = value;
    limit = PAGE_SIZE;
  }

  function setOwner(value: LawOwner | "") {
    owner = value;
    limit = PAGE_SIZE;
  }

  function setVisType(value: VisType | "") {
    visType = value;
    limit = PAGE_SIZE;
  }

  // Moves focus to the first filter, because the reset button disappears.
  function resetFilters() {
    pattern = "";
    owner = "";
    visType = "";
    limit = PAGE_SIZE;
    filterGroup?.querySelector("button")?.focus();
  }

  function handleInput() {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(applyQuery, DEBOUNCE_MS);
  }

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    applyQuery();
  }

  // Moves focus to the first newly shown card, so keyboard and screen reader
  // users continue where the list grew instead of staying on the button.
  async function showMore() {
    const firstNew = limit;
    limit += PAGE_SIZE;
    await tick();
    list?.children[firstNew]?.querySelector("a")?.focus();
  }

  function countLabel(count: number) {
    return count === 1 ? "1 Visualisierung" : `${count} Visualisierungen`;
  }

  $effect(() => () => clearTimeout(debounceTimer));
</script>

<div class="space-y-32">
  <div role="search" class="space-y-32">
    <form class="kern-form-input max-w-a11y" onsubmit={handleSubmit}>
      <label class="kern-label" for="diagram-search">Suchbegriff</label>
      <div class="kern-input-group">
        <input
          class="kern-form-input__input"
          id="diagram-search"
          type="search"
          autocomplete="off"
          bind:value={input}
          oninput={handleInput}
        />
        <button type="submit" class="kern-btn kern-btn--primary">
          <span class="kern-icon kern-icon--search" aria-hidden="true"></span>
          <span class="kern-sr-only">Suchen</span>
        </button>
      </div>
    </form>
    <div
      bind:this={filterGroup}
      role="group"
      aria-label="Filter"
      class="flex flex-wrap gap-16"
    >
      <FilterPill
        label="Kategorie"
        allLabel="Alle Kategorien"
        options={allPatterns}
        bind:value={() => pattern, setPattern}
      />
      <FilterPill
        label="Ressort"
        allLabel="Alle Ressorts"
        options={allOwners}
        bind:value={() => owner, setOwner}
      />
      <FilterPill
        label="Darstellung"
        allLabel="Alle Darstellungen"
        options={visTypeOptions}
        bind:value={() => visType, setVisType}
      />
      {#if hasActiveFilters(filters)}
        <button
          type="button"
          class="kern-btn kern-btn--tertiary kern-btn--small"
          title="Alle Filter zurücksetzen"
          onclick={resetFilters}
        >
          <span
            class="kern-icon kern-icon--close kern-icon--default"
            aria-hidden="true"
          ></span>
          <span class="kern-label kern-sr-only">Alle Filter zurücksetzen</span>
        </button>
      {/if}
    </div>
  </div>

  <div aria-live="polite">
    {#if active && results.length === 0}
      <div class="flex flex-col items-start gap-16">
        <p class="kern-body mb-0 italic">
          Keine Visualisierung gefunden. Ihr Gesetz ist nicht dabei? Schreiben
          Sie uns!
        </p>
        <a class="kern-btn kern-btn--secondary" href={suggestionHref}>
          <span
            class="kern-icon kern-icon--mail kern-icon--default"
            aria-hidden="true"
          ></span>
          <span class="kern-label">Vorschlag einreichen</span>
        </a>
      </div>
    {:else if active}
      <p class="kern-body mb-0">{countLabel(results.length)} gefunden</p>
    {:else}
      <p class="kern-body mb-0">{countLabel(results.length)}</p>
    {/if}
  </div>

  {#if visibleResults.length > 0}
    <ul
      bind:this={list}
      class="list-unstyled grid grid-cols-1 gap-24 md:grid-cols-3"
    >
      {#each visibleResults as entry (entry.key)}
        <li>
          <DiagramCard
            short={entry.short}
            filename={entry.filename}
            title={entry.name}
            href={entry.href}
            articles={entry.articles}
          />
        </li>
      {/each}
    </ul>
    {#if results.length > limit}
      <button
        type="button"
        class="kern-btn kern-btn--secondary"
        onclick={showMore}
      >
        <span class="kern-label">Mehr anzeigen</span>
      </button>
    {/if}
  {/if}
</div>
