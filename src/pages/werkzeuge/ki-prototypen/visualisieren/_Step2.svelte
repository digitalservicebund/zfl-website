<script lang="ts">
  import PresetBtn from "./_PresetBtn.svelte";
  import LoadingIndicator from "@/pages/werkzeuge/ki-prototypen/_shared/LoadingIndicator.svelte";
  import { getWizardContext } from "./_wizardState.svelte.ts";
  import { visTypeIcons } from "./_visTypeIcons.ts";

  const wizard = getWizardContext();

  // Options matching the preset chosen in step 1 first; the sort is stable,
  // so the original order is kept within each group.
  const sortedVisOptions = $derived(
    wizard.visOptions.toSorted(
      (a, b) =>
        Number(b.visType === wizard.preset) -
        Number(a.visType === wizard.preset),
    ),
  );
</script>

<div class="space-y-32">
  {#if wizard.visOptionsSource}
    {#if wizard.visOptionsError}
      <p class="kern-error" role="alert">{wizard.visOptionsError}</p>
    {:else}
      {#if !wizard.isLoadingVisOptions}
        <div class="kern-form-input">
          <h1 class="step-heading kern-heading-large mb-16">
            Welchen Teilbereich möchten Sie visualisieren?
          </h1>
          <div class="mt-16 flex flex-col w-full gap-8">
            {#each sortedVisOptions as option (option.name)}
              <PresetBtn
                active={option.name === wizard.selectedVisOption?.name}
                onclick={() => (wizard.selectedVisOption = option)}
                icon={visTypeIcons[option.visType]}
                inline
              >
                <div class="flex justify-between items-center w-full">
                  <span>{option.name}</span>
                  {#if option.articles.length}
                    <span class="kern-body--muted">
                      {option.articles.join(", ")}
                    </span>
                  {/if}
                </div>
              </PresetBtn>
            {/each}
          </div>
        </div>
      {/if}
      {#if wizard.isLoadingVisOptions}
        <LoadingIndicator message={wizard.loadingStatusMessage} />
      {/if}
    {/if}
  {/if}
</div>
