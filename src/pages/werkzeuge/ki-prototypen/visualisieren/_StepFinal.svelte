<script lang="ts">
  import { untrack } from "svelte";
  import { liveAi } from "@/config/features";
  import Select from "@/pages/werkzeuge/ki-prototypen/_shared/Select.svelte";
  import LoadingIndicator from "@/pages/werkzeuge/ki-prototypen/_shared/LoadingIndicator.svelte";
  import IconInfo from "~icons/ic/outline-info";
  import { resolveSourceUrl } from "@/pages/werkzeuge/ki-prototypen/_shared/source.ts";
  import { getWizardContext } from "./_wizardState.svelte.ts";
  import { visTypeIcons } from "./_visTypeIcons.ts";
  import ChatInput from "./_ChatInput.svelte";
  import ChatMessages from "./_ChatMessages.svelte";
  import { ChatState } from "./_chatState.svelte.ts";
  import { createRefineChatBackend } from "./_chatBackend.ts";
  import { nodesReferencingLaws } from "./_lawHighlight.ts";

  interface Props {
    expanded?: boolean;
  }

  const { expanded = true }: Props = $props();

  const wizard = getWizardContext();

  const chat = new ChatState(createRefineChatBackend(wizard), [
    {
      id: "greeting",
      role: "assistant",
      content: "Haben Sie Änderungswünsche?",
    },
  ]);

  // The chat refers to the current diagram, so it starts over (and cancels
  // a pending refinement) when the user switches to another Teilbereich
  $effect(() => {
    void wizard.selectedVisOption;
    untrack(() => chat.reset());
  });

  const sourceLaws = $derived(wizard.selectedVisOption?.laws ?? []);

  function setHighlighted(law: string, highlighted: boolean) {
    const others = wizard.highlightedLaws.filter((other) => other !== law);
    wizard.highlightedLaws = highlighted ? [...others, law] : others;
  }

  let chatScrollEl: HTMLDivElement | undefined = $state();

  $effect(() => {
    void chat.messages.length;
    void chat.messages.at(-1)?.content;
    void chat.status;
    chatScrollEl?.scrollTo({
      top: chatScrollEl.scrollHeight,
      behavior: "smooth",
    });
  });
</script>

<div class="flex flex-1 min-h-0 flex-col gap-32">
  <div class="flex flex-1 min-h-0 flex-col gap-32">
    <hgroup class={expanded ? undefined : "contents"}>
      {#if expanded && wizard.selectedExample && wizard.selectedExample.short !== wizard.selectedExample.title}
        <p class="kern-preline">{wizard.selectedExample.short}</p>
      {/if}
      <!-- Only hidden visually when collapsed: it's the page's h1. Hyphenates
           only words too long for the narrowest sidebar. -->
      <h1
        class={expanded
          ? "kern-heading-medium p-0 wrap-break-word hyphens-auto [hyphenate-limit-chars:24_6_6]"
          : "kern-sr-only"}
      >
        {wizard.selectedExample?.title ?? "Eigenes Vorhaben"}
      </h1>
    </hgroup>
    {#if expanded}
      <div class="kern-form-input w-full">
        <label class="kern-label" for="vis-option">Teilbereich</label>
        <Select
          items={wizard.visOptions}
          bind:selected={wizard.selectedVisOption}
          getLabel={(option) => option.name}
          id="vis-option"
          class="w-full"
        >
          {#snippet option(option)}
            {@const Icon = visTypeIcons[option.visType]}
            <Icon class="size-24 shrink-0 text-cosmic-blue-400" />
            <span class="truncate">{option.name}</span>
          {/snippet}
        </Select>
      </div>
      {#if wizard.isLoading}
        <LoadingIndicator message={wizard.loadingStatusMessage} />
      {:else if wizard.mermaidError}
        <p class="kern-error" role="alert">{wizard.mermaidError}</p>
      {:else}
        <div
          bind:this={chatScrollEl}
          class="scrollable-chat scroll-shadow flex-1 min-h-0 overflow-y-auto wrap-break-word hyphens-auto [hyphenate-limit-chars:12_5_5]"
        >
          {#if wizard.summary}
            <p class="kern-body">{wizard.summary}</p>
          {/if}
          {#if liveAi && wizard.versions.length > 0}
            <div class="flex mb-16">
              <!-- Same markup as KernBadge.astro (not usable from Svelte),
                   wrapped in a button like FilterButton.astro -->
              <button
                type="button"
                class="shrink-0"
                onclick={() => wizard.showVersion(0)}
                aria-current={wizard.versionIndex === 0 ? "true" : undefined}
                aria-label="Version 1 anzeigen"
              >
                <span
                  class="kern-badge kern-badge--filter interactive"
                  data-inactive={wizard.versionIndex === 0 ? undefined : "true"}
                >
                  <span class="kern-label">Version 1</span>
                </span>
              </button>
            </div>
          {/if}
          {#if sourceLaws.length > 1}
            <!-- Diagrams across several laws list just the laws; each can
                 highlight the steps that reference it. -->
            <fieldset class="m-0 border-0 p-0">
              <legend class="kern-label p-0">Quellen</legend>
              <p
                id="source-laws-hint"
                class="kern-body--small kern-body--muted"
              >
                Auswählen, um die zugehörigen Schritte zu markieren
              </p>
              <div
                class="grid grid-cols-[repeat(auto-fill,minmax(12rem,1fr))] gap-x-16 gap-y-8 pl-8"
              >
                {#each sourceLaws as law, index (law.abbreviation)}
                  {@const id = `source-law-${index}`}
                  {@const stepCount = nodesReferencingLaws(wizard.nodeDetails, [
                    law.abbreviation,
                  ]).size}
                  <div
                    class="kern-form-check grid-cols-[var(--kern-metric-dimension-large)_auto_auto] items-center justify-start pr-0!"
                  >
                    <input
                      class="kern-form-check__checkbox"
                      {id}
                      type="checkbox"
                      aria-describedby="source-laws-hint"
                      checked={wizard.highlightedLaws.includes(
                        law.abbreviation,
                      )}
                      disabled={stepCount === 0}
                      onchange={(event) =>
                        setHighlighted(
                          law.abbreviation,
                          event.currentTarget.checked,
                        )}
                    />
                    <label
                      class="kern-label pt-0! pl-12! whitespace-nowrap"
                      for={id}
                      title={law.title}
                    >
                      {law.abbreviation}
                    </label>
                    <a
                      href={law.href}
                      target="_blank"
                      class="kern-btn kern-btn--tertiary kern-btn--only-icon kern-btn--x-small my-0 ml-4"
                      aria-label={`${law.abbreviation} öffnen (${law.title})`}
                      title={`${law.title} öffnen`}
                    >
                      <span
                        class="kern-icon kern-icon--open-in-new kern-icon--default"
                        aria-hidden="true"
                      ></span>
                    </a>
                  </div>
                {/each}
              </div>
            </fieldset>
          {:else if sourceLaws.length === 1 || wizard.selectedExample}
            {@const law = sourceLaws.at(0)}
            <p class="kern-body kern-body--muted">
              Quelle:
              {#if law}
                <a href={law.href} target="_blank" title={law.title}>
                  {law.abbreviation}
                </a>
              {:else if wizard.selectedExample?.source}
                <!-- AI-suggested diagrams don't name their laws -->
                <a
                  href={resolveSourceUrl(wizard.selectedExample.source)}
                  target="_blank"
                >
                  {wizard.selectedExample.short}
                </a>
              {/if}
              {#if wizard.selectedVisOption?.articles.length}
                {wizard.selectedVisOption.articles.join(", ")}
              {/if}
            </p>
          {/if}
          {#if liveAi}
            <ChatMessages
              messages={chat.messages}
              status={chat.status}
              versionIndex={wizard.versionIndex}
              onShowVersion={(index) => wizard.showVersion(index)}
            />
          {/if}
        </div>
      {/if}
    {/if}
  </div>
  {#if expanded}
    <div class="space-y-24">
      {#if !wizard.isLoading && wizard.mermaidSource}
        {#if liveAi}
          <ChatInput
            onSubmit={(text) => chat.send(text)}
            onStop={() => chat.stop()}
            isBusy={chat.isBusy}
          />
        {/if}
        <p class="kern-body--small kern-body--muted flex items-center gap-4">
          <IconInfo class="size-16 shrink-0" aria-hidden="true" />
          KI-generierte Inhalte
        </p>
      {/if}
    </div>
  {/if}
</div>

<style>
  /* Pure-CSS "scroll shadow", same as in bessere-rechtsetzung/_FlowSidebar.svelte
     Reference: https://css-tricks.com/books/greatest-css-tricks/scroll-shadows/
  */
  .scroll-shadow {
    background:
    /* Shadow Cover TOP */
      linear-gradient(
          var(--kern-color-layout-background-default) 30%,
          rgba(255, 255, 255, 0)
        )
        center top,
      /* Shadow Cover BOTTOM */
      linear-gradient(
          rgba(255, 255, 255, 0),
          var(--kern-color-layout-background-default) 70%
        )
        center bottom,
      /* Shadow TOP */
      radial-gradient(
          farthest-side at 50% 0,
          rgba(0, 0, 0, 0.2),
          rgba(0, 0, 0, 0)
        )
        center top,
      /* Shadow BOTTOM */
      radial-gradient(
          farthest-side at 50% 100%,
          rgba(0, 0, 0, 0.2),
          rgba(0, 0, 0, 0)
        )
        center bottom;

    background-repeat: no-repeat;
    background-size:
      100% 40px,
      100% 40px,
      100% 14px,
      100% 14px;
    background-attachment: local, local, scroll, scroll;
  }
</style>
