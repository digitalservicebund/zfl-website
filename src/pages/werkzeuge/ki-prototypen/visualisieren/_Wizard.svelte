<script lang="ts">
  import mermaid from "mermaid";
  import { tick, untrack } from "svelte";
  import { SvelteURLSearchParams } from "svelte/reactivity";
  import {
    isMermaidFlowchart,
    mermaidFlowchartToRulemapXml,
  } from "./_mermaid2RulemapXML.ts";
  import { parseMmdFrontmatter } from "./_mmdFrontmatter.ts";
  import { wrappingWidthFor } from "./_mermaidConfig.ts";
  import { resolveSourceUrl } from "@/pages/werkzeuge/ki-prototypen/_shared/source.ts";
  import { createFakeLoadingSequence } from "@/pages/werkzeuge/ki-prototypen/_shared/fakeLoading.ts";
  import {
    getMermaid,
    getVisOptions,
  } from "@/pages/werkzeuge/ki-prototypen/_shared/api.ts";
  import CanvasViewer from "./_CanvasViewer.svelte";
  import DiagramLegend from "./_DiagramLegend.svelte";
  import { extractLanes, type LegendLane } from "./_diagramLegend.ts";
  import Select from "@/pages/werkzeuge/ki-prototypen/_shared/Select.svelte";
  import { markChanges } from "./_diagramDiff.ts";
  import {
    boldToMarkdown,
    downloadBlob,
    parseSvg,
    stripLinks,
    svgToPngBlob,
    svgToSvgBlob,
  } from "./_diagramExport.ts";
  import type { LawExample, VisType } from "./_types";
  import { visTypeIcons } from "./_visTypeIcons.ts";
  import Step1 from "./_Step1.svelte";
  import { WizardState, setWizardContext } from "./_wizardState.svelte.ts";
  import Step2 from "./_Step2.svelte";
  import StepFinal from "./_StepFinal.svelte";
  import { steps } from "./_steps.ts";
  import { werkzeuge_kiPrototypen_visualisieren } from "@/config/routes";
  import IconChevronRight from "~icons/ic/outline-chevron-right";

  let { examples }: { examples: LawExample[] } = $props();

  const wizard = new WizardState();
  setWizardContext(wizard);

  function configureMermaid(htmlLabels: boolean, wrappingWidth = 400) {
    mermaid.initialize({
      startOnLoad: false,
      htmlLabels,
      flowchart: { htmlLabels, wrappingWidth },
    });
  }

  // Interactive, on-screen rendering keeps HTML labels so the <a> links in
  // the .mmd sources (see resolveNormLinks) are clickable.
  configureMermaid(true);

  // Root-relative rather than relative, so moving this file doesn't silently
  // turn the glob empty; keys then start with "/src/content/…" as well.
  const mermaidSources = import.meta.glob<string>(
    "/src/content/ki-visualisierungen/*/*.mmd",
    {
      query: "?raw",
      import: "default",
    },
  );

  function resolveNormLinks(mmd: string, lawSource: string): string {
    return mmd.replaceAll("{{ELI}}", resolveSourceUrl(lawSource));
  }

  const searchParams = new SvelteURLSearchParams(
    typeof window === "undefined" ? "" : window.location.search,
  );
  const initialNorm = searchParams.get("norm");
  const initialVisualization = searchParams.get("visualization");
  const initialPreset = searchParams.get("preset");
  let hasAppliedInitialVisualization = false;

  // Lets the intro page's vis type links preselect the preset in step 1.
  // visTypeIcons has one key per VisType, so it doubles as a runtime check
  // without pulling zod into the client bundle.
  if (initialPreset && Object.hasOwn(visTypeIcons, initialPreset)) {
    wizard.preset = initialPreset as VisType;
  }

  const initialExample = untrack(() =>
    examples.find((example) => example.short === initialNorm),
  );
  const initialOption = initialExample?.visOptions.find(
    (option) => option.name === initialVisualization,
  );

  if (initialExample) {
    wizard.selectedLawType = "existing";
    wizard.selectedExample = initialExample;
  }
  if (initialOption) wizard.currentStep = steps.length;

  const LAW_STEP_STATUS_MESSAGES = [
    "Lese Gesetzestext …",
    "Analysiere Struktur …",
    "Identifiziere mögliche Visualisierungen …",
  ];
  const VIS_OPTION_STEP_STATUS_MESSAGES = [
    "Extrahiere Prozessschritte …",
    "Erstelle Diagramm …",
    "Rendere Visualisierung …",
  ];
  wizard.loadingStatusMessage = LAW_STEP_STATUS_MESSAGES[0];

  $effect(() => {
    if (!wizard.visOptionsSource) {
      wizard.visOptions = [];
      wizard.selectedVisOption = undefined;
      wizard.visOptionsSessionId = undefined;
      wizard.visOptionsError = undefined;
      wizard.isLoadingVisOptions = false;
      return;
    }
    const source = wizard.visOptionsSource;

    let cancelled = false;
    wizard.isLoadingVisOptions = true;
    wizard.selectedVisOption = undefined;
    wizard.visOptions = [];
    wizard.visOptionsSessionId = undefined;
    wizard.visOptionsError = undefined;

    const isInitialLoad = !hasAppliedInitialVisualization;
    hasAppliedInitialVisualization = true;

    // Skips the fake delay when opening a shared URL: the step showing it
    // (step 2) is skipped anyway.
    const { promise: fakeDelay, cancel } =
      isInitialLoad && initialOption
        ? { promise: Promise.resolve(), cancel: () => {} }
        : createFakeLoadingSequence(
            LAW_STEP_STATUS_MESSAGES,
            (message) => (wizard.loadingStatusMessage = message),
          );

    Promise.all([getVisOptions(source), fakeDelay])
      .then(([result]) => {
        if (cancelled) return;
        wizard.visOptions = result.options;
        wizard.visOptionsSessionId = result.sessionId;
        wizard.isLoadingVisOptions = false;

        if (isInitialLoad && initialOption) {
          wizard.selectedVisOption = result.options.find(
            (option) => option.name === initialOption.name,
          );
        }
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        console.error(error);
        wizard.visOptionsError =
          "Die Visualisierungsoptionen konnten nicht geladen werden.";
        wizard.isLoadingVisOptions = false;
      });

    return () => {
      cancelled = true;
      cancel();
    };
  });

  // Advances past step 1 as soon as a valid input is provided. Reads
  // wizard.currentStep via untrack so navigating back to step 1 (where the
  // input is still set from before) doesn't immediately bounce forward again.
  $effect(() => {
    if (wizard.visOptionsSource) {
      untrack(() => {
        if (wizard.currentStep < 2) wizard.currentStep = 2;
      });
    }
  });

  // Advances before the diagram has loaded, so StepFinal can show its own
  // loading state. untrack: see above.
  $effect(() => {
    if (wizard.selectedVisOption) {
      untrack(() => {
        if (wizard.currentStep < steps.length)
          wizard.currentStep = steps.length;
      });
    }
  });

  $effect(() => {
    if (wizard.selectedExample) {
      searchParams.set("norm", wizard.selectedExample.short);
    } else {
      searchParams.delete("norm");
    }

    if (wizard.selectedVisOption) {
      searchParams.set("visualization", wizard.selectedVisOption.name);
    } else {
      searchParams.delete("visualization");
    }

    const query = searchParams.toString();
    const newUrl = `${window.location.pathname}${query ? `?${query}` : ""}${window.location.hash}`;
    window.history.replaceState(null, "", newUrl);
  });

  let diagramSvg = $state("");
  // Set with diagramSvg: after a chat refinement, the viewer keeps its zoom
  // and scroll position instead of fitting the new diagram
  let keepDiagramView = $state(false);
  // Read from the rendered diagram (see CanvasViewer's onRender), since the
  // lane colors come from Mermaid's theme
  let legendLanes: LegendLane[] = $state([]);
  // Actor overviews use plain boxes without the process shape convention
  const showLegendSymbols = $derived(
    wizard.selectedVisOption !== undefined &&
      wizard.selectedVisOption.visType !== "actors",
  );
  const hasNodeDetails = $derived(Object.keys(wizard.nodeDetails).length > 0);
  let renderCount = 0;
  let saveDialogEl: HTMLDialogElement | undefined = $state();
  let editDialogEl: HTMLDialogElement | undefined = $state();

  $effect(() => {
    wizard.nodeDetails = {};
    if (!wizard.selectedVisOption) {
      wizard.mermaidSource = "";
      wizard.summary = "";
      wizard.isLoading = false;
      wizard.mermaidError = undefined;
      return;
    }

    if (wizard.selectedLawType === "existing") {
      if (!wizard.selectedExample) {
        wizard.mermaidSource = "";
        wizard.summary = "";
        wizard.isLoading = false;
        return;
      }
      const example = wizard.selectedExample;
      const option = wizard.selectedVisOption;

      let cancelled = false;
      wizard.isLoading = true;
      wizard.mermaidError = undefined;

      const path = `/src/content/ki-visualisierungen/${example.short}/${option.filename}.mmd`;
      const lawSource = example.source;

      const { promise: fakeDelay, cancel } = createFakeLoadingSequence(
        VIS_OPTION_STEP_STATUS_MESSAGES,
        (message) => (wizard.loadingStatusMessage = message),
      );

      Promise.all([mermaidSources[path](), fakeDelay]).then(([source]) => {
        if (cancelled) return;
        const parsed = parseMmdFrontmatter(resolveNormLinks(source, lawSource));
        wizard.summary = parsed.summary;
        wizard.nodeDetails = parsed.nodes;
        wizard.startVersions(parsed.body);
      });

      return () => {
        cancelled = true;
        cancel();
      };
    } else {
      if (!wizard.visOptionsSessionId) {
        wizard.mermaidSource = "";
        wizard.summary = "";
        wizard.isLoading = false;
        return;
      }
      const sessionId = wizard.visOptionsSessionId;
      const option = wizard.selectedVisOption;

      let cancelled = false;
      wizard.isLoading = true;
      wizard.summary = "";
      wizard.mermaidError = undefined;

      const { promise: fakeDelay, cancel } = createFakeLoadingSequence(
        VIS_OPTION_STEP_STATUS_MESSAGES,
        (message) => (wizard.loadingStatusMessage = message),
      );

      Promise.all([getMermaid(sessionId, option), fakeDelay])
        .then(([{ mermaid, summary }]) => {
          if (cancelled) return;
          wizard.summary = summary;
          wizard.startVersions(mermaid);
        })
        .catch((error: unknown) => {
          if (cancelled) return;
          console.error(error);
          wizard.mermaidError = "Das Diagramm konnte nicht erstellt werden.";
          wizard.isLoading = false;
        });

      return () => {
        cancelled = true;
        cancel();
      };
    }
  });

  $effect(() => {
    if (!wizard.mermaidSource) return;

    let cancelled = false;
    const highlightChanges = wizard.highlightChanges;
    wizard.highlightChanges = false;
    const previousSvg = untrack(() => diagramSvg);

    configureMermaid(true, wrappingWidthFor(wizard.mermaidSource));
    mermaid
      .render(`mermaid-diagram-${renderCount++}`, wizard.mermaidSource)
      .then(({ svg }) => {
        if (cancelled) return;
        keepDiagramView = highlightChanges && Boolean(previousSvg);
        diagramSvg =
          highlightChanges && previousSvg ? markChanges(previousSvg, svg) : svg;
        wizard.isLoading = false;
      });

    return () => {
      cancelled = true;
    };
  });

  let filenameBase = $derived(
    wizard.selectedExample?.short ?? "eigener-entwurf",
  );

  function downloadExport(blob: Blob, extension: string) {
    if (!wizard.selectedVisOption) return;
    downloadBlob(
      blob,
      `${filenameBase}-${wizard.selectedVisOption.name}.${extension}`,
    );
  }

  // Renders without HTML labels, so the SVG has no foreignObject, which
  // external SVG viewers can't display.
  async function renderExportSvg(): Promise<SVGSVGElement | null> {
    const exportSource = boldToMarkdown(stripLinks(wizard.mermaidSource));

    const wrappingWidth = wrappingWidthFor(exportSource);
    configureMermaid(false, wrappingWidth);
    let svg: string;
    try {
      ({ svg } = await mermaid.render(
        `mermaid-export-${renderCount++}`,
        exportSource,
      ));
    } finally {
      configureMermaid(true, wrappingWidth);
    }

    return parseSvg(svg);
  }

  async function downloadSvg() {
    if (!wizard.mermaidSource || !wizard.selectedVisOption) return;

    const svgElement = await renderExportSvg();
    if (svgElement) downloadExport(svgToSvgBlob(svgElement), "svg");
  }

  async function downloadPng() {
    if (!diagramSvg || !wizard.selectedVisOption) return;

    const svgElement = parseSvg(diagramSvg);
    if (!svgElement) return;

    const blob = await svgToPngBlob(svgElement);
    if (blob) downloadExport(blob, "png");
  }

  let mermaidCopied = $state(false);
  let mermaidCopiedTimeoutId: ReturnType<typeof setTimeout> | undefined;

  async function copyMermaidSource() {
    if (!wizard.mermaidSource) return;

    await navigator.clipboard.writeText(stripLinks(wizard.mermaidSource));

    mermaidCopied = true;
    clearTimeout(mermaidCopiedTimeoutId);
    mermaidCopiedTimeoutId = setTimeout(() => {
      mermaidCopied = false;
    }, 1500);
  }

  let drawioUrl = $derived(
    wizard.mermaidSource
      ? `https://app.diagrams.net/#create=${encodeURIComponent(
          JSON.stringify({ type: "mermaid", data: wizard.mermaidSource }),
        )}`
      : undefined,
  );

  let canExportRulemap = $derived(
    wizard.mermaidSource ? isMermaidFlowchart(wizard.mermaidSource) : false,
  );

  // Matches the direction in a diagram header, e.g. "flowchart TD"
  const DIRECTION_PATTERN = /^(\s*(?:flowchart|swimlane-beta)\s+)(TD|TB|LR)\b/m;

  let canFlip = $derived(DIRECTION_PATTERN.test(wizard.mermaidSource));

  function flipDirection() {
    wizard.updateCurrentVersion(
      wizard.mermaidSource.replace(
        DIRECTION_PATTERN,
        (_, prefix: string, direction: string) =>
          `${prefix}${direction === "LR" ? "TD" : "LR"}`,
      ),
    );
  }

  let versionItems = $derived(
    wizard.versions.map((version, index) => ({ ...version, index })).reverse(),
  );

  function versionLabel(item: { index: number; label?: string }): string {
    return item.label
      ? `v${item.index + 1} · ${item.label}`
      : `v${item.index + 1}`;
  }

  let showCanvas = $derived(wizard.currentStep === steps.length);

  let isSidebarExpanded = $state(true);
  let isSidebarCollapsed = $derived(showCanvas && !isSidebarExpanded);
  // Keeps the sidebar's content rendered until it has slid out
  let isSidebarSliding = $state(false);
  let isSidebarVisible = $derived(isSidebarExpanded || isSidebarSliding);
  let wizardEl: HTMLDivElement | undefined = $state();
  let sidebarToggleCount = 0;

  async function toggleSidebar() {
    const toggleId = ++sidebarToggleCount;
    isSidebarExpanded = !isSidebarExpanded;
    isSidebarSliding = true;
    await tick();
    // Empty on mobile and with reduced motion, where nothing slides
    const transitions = wizardEl?.getAnimations() ?? [];
    await Promise.allSettled(transitions.map(({ finished }) => finished));
    // Toggling again mid-slide cancels the first transition
    if (toggleId === sidebarToggleCount) isSidebarSliding = false;
  }

  let lawCrumbLabel = $derived(
    wizard.selectedLawType === "existing"
      ? wizard.selectedExample?.short
      : wizard.analyzedDraftText && "Eigenes Vorhaben",
  );

  // Starts with the button's visible text when collapsed, which may be truncated
  let sidebarToggleLabel = $derived(
    isSidebarCollapsed
      ? `${[lawCrumbLabel, wizard.selectedVisOption?.name].filter(Boolean).join(" – ")}: Seitenmenü öffnen`
      : "Seitenmenü schließen",
  );

  function downloadRulemapXml() {
    if (!wizard.mermaidSource || !wizard.selectedVisOption) return;

    const xml = mermaidFlowchartToRulemapXml(
      wizard.mermaidSource,
      `${filenameBase}: ${wizard.selectedVisOption.name}`,
    );

    downloadExport(new Blob([xml], { type: "application/xml" }), "xml");
  }
</script>

{#snippet loadingDiagramPlaceholder()}
  <svg
    viewBox="0 0 320 260"
    class="h-full max-h-500 w-full max-w-420"
    role="img"
    aria-label="Diagramm wird geladen"
  >
    <g
      class="fill-none stroke-gray-400"
      stroke-width="2"
      stroke-linecap="round"
    >
      <path d="M160 56 V80" />
      <path d="M160 116 V128 H60 V152" />
      <path d="M160 116 V128 H260 V152" />
      <path d="M60 188 V200 H160 V222" />
      <path d="M260 188 V200 H160 V222" />
    </g>
    <g class="stroke-gray-400" stroke-width="2">
      <rect
        x="110"
        y="20"
        width="100"
        height="36"
        rx="6"
        class="fill-gray-300 animate-pulse"
        style="animation-delay: 0ms"
      />
      <rect
        x="110"
        y="80"
        width="100"
        height="36"
        rx="6"
        class="fill-gray-300 animate-pulse"
        style="animation-delay: 150ms"
      />
      <rect
        x="10"
        y="152"
        width="100"
        height="36"
        rx="6"
        class="fill-gray-300 animate-pulse"
        style="animation-delay: 300ms"
      />
      <rect
        x="210"
        y="152"
        width="100"
        height="36"
        rx="6"
        class="fill-gray-300 animate-pulse"
        style="animation-delay: 450ms"
      />
      <rect
        x="110"
        y="222"
        width="100"
        height="36"
        rx="6"
        class="fill-gray-300 animate-pulse"
        style="animation-delay: 600ms"
      />
    </g>
  </svg>
{/snippet}

{#snippet exportButtons()}
  <div class="flex flex-col items-start">
    <button
      type="button"
      onclick={downloadSvg}
      class="kern-btn kern-btn--tertiary"
    >
      <span
        class="kern-icon kern-icon--download kern-icon--default"
        aria-hidden="true"
      ></span>
      <span class="kern-label">SVG</span>
    </button>
    <button
      type="button"
      onclick={downloadPng}
      class="kern-btn kern-btn--tertiary"
    >
      <span
        class="kern-icon kern-icon--download kern-icon--default"
        aria-hidden="true"
      ></span>
      <span class="kern-label">PNG</span>
    </button>
    <button
      type="button"
      onclick={downloadRulemapXml}
      disabled={!canExportRulemap}
      class="kern-btn kern-btn--tertiary"
      title={canExportRulemap
        ? undefined
        : "Rulemap XML Export ist derzeit nur für Flowcharts verfügbar"}
    >
      <span
        class="kern-icon kern-icon--download kern-icon--default"
        aria-hidden="true"
      ></span>
      <span class="kern-label">Rulemap XML</span>
    </button>
    <button
      type="button"
      onclick={copyMermaidSource}
      class="kern-btn kern-btn--tertiary"
    >
      <span
        class="kern-icon {mermaidCopied
          ? 'kern-icon--check'
          : 'kern-icon--content-copy'} kern-icon--default"
        aria-hidden="true"
      ></span>
      <span class="kern-label" aria-live="polite">
        {mermaidCopied ? "In Zwischenablage kopiert" : "Mermaid kopieren"}
      </span>
    </button>
  </div>
{/snippet}

<main class="h-full">
  <div
    id="wizard"
    bind:this={wizardEl}
    class={[
      // Explicit rows, since auto rows would grow with the chat's content.
      // relative: anchors the floating breadcrumb row
      "relative grid grid-cols-1 grid-rows-[minmax(0,1fr)] h-full overflow-hidden",
      // A third of the screen, within what suits the sidebar's content
      "[--sidebar-width:clamp(320px,100vw/3,480px)]",
      !showCanvas
        ? "sm:grid-cols-[1fr_0fr]"
        : isSidebarCollapsed
          ? "sm:grid-cols-[0px_1fr]"
          : "sm:grid-cols-[var(--sidebar-width)_1fr]",
      // Only while toggling: the diagram's initial zoom depends on the canvas
      // width, so it must not slide in when the canvas first appears
      isSidebarSliding &&
        "sm:motion-safe:transition-[grid-template-columns] sm:motion-safe:duration-200 sm:motion-safe:ease-out",
      showCanvas &&
        (isSidebarCollapsed
          ? "max-sm:grid-rows-[auto_minmax(0,1fr)]"
          : "max-sm:grid-rows-[minmax(0,1fr)_minmax(0,1fr)]"),
    ]}
  >
    <div
      id="vis-chat"
      class={[
        "min-w-0 w-full max-h-full",
        showCanvas
          ? "overflow-x-hidden overflow-y-auto"
          : "max-w-900 mx-auto overflow-auto py-md px-16 sm:px-32",
      ]}
    >
      <div
        class={[
          "flex flex-col h-full gap-32",
          // Fixed width, so the column clips the content while sliding instead
          // of rewrapping it. The padding is in here, as it would otherwise keep
          // the collapsed column 64px wide.
          showCanvas && "sm:w-(--sidebar-width) pt-md px-16 sm:px-32 sm:pb-md",
          showCanvas && (isSidebarCollapsed ? "max-sm:gap-16" : "max-sm:pb-md"),
        ]}
      >
        <!-- Floats above the sidebar and canvas, so it stays put while the sidebar
             slides; the wrapper reserves its height. Offset and height match the
             canvas' buttons. On mobile it stays a bar above the canvas, as it would
             cover those buttons. -->
        <div class={showCanvas && "sm:h-24 sm:shrink-0"}>
          <div
            class={[
              "flex items-center justify-between",
              isSidebarCollapsed ? "gap-4 sm:gap-0" : "gap-8",
              showCanvas &&
                "sm:absolute sm:left-16 sm:top-16 sm:z-30 sm:w-[calc(var(--sidebar-width)-32px)] sm:rounded-sm sm:bg-white sm:px-16 sm:py-12 sm:motion-safe:transition-shadow sm:motion-safe:duration-200",
              isSidebarCollapsed && "sm:shadow-md",
            ]}
          >
            <nav
              aria-label="Brotkrümelnavigation"
              class={isSidebarCollapsed ? "shrink-0" : "min-w-0 flex-1"}
            >
              <ul
                class="list-unstyled kern-preline kern-preline--small flex w-full flex-wrap items-center gap-y-4"
              >
                <!-- In the floating bar, both buttons reach its edges, so their
                   hover background fills it -->
                <li
                  class={[
                    "-my-12 -ml-12 flex max-w-[calc(100%+12px)]",
                    isSidebarCollapsed && "sm:-ml-16 sm:max-w-none",
                  ]}
                >
                  <a
                    href={werkzeuge_kiPrototypen_visualisieren.path}
                    class={[
                      "kern-btn kern-btn--tertiary min-w-0 gap-4 px-12",
                      isSidebarCollapsed && "sm:px-16",
                    ]}
                    aria-label={isSidebarCollapsed ? "Übersicht" : undefined}
                    title={isSidebarCollapsed ? "Übersicht" : undefined}
                  >
                    <span
                      class="kern-icon kern-icon--home kern-icon--default shrink-0"
                      aria-hidden="true"
                    ></span>
                    {#if !isSidebarCollapsed}
                      <span
                        class="kern-label truncate p-0 text-base font-normal"
                      >
                        Gesetze visualisieren
                      </span>
                    {/if}
                  </a>
                </li>
                {#if lawCrumbLabel && wizard.currentStep === 2}
                  <li class="flex items-center gap-12">
                    <IconChevronRight
                      class="size-16 shrink-0"
                      aria-hidden="true"
                    />
                    <span aria-current="page">{lawCrumbLabel}</span>
                  </li>
                {/if}
              </ul>
            </nav>
            {#if showCanvas}
              <button
                type="button"
                class={[
                  "kern-btn kern-btn--tertiary -my-12 -mr-12 gap-8 self-start px-12",
                  isSidebarCollapsed
                    ? "min-w-0 flex-1 justify-between sm:-mr-16 sm:pr-16"
                    : "shrink-0",
                ]}
                onclick={toggleSidebar}
                aria-expanded={isSidebarExpanded}
                aria-label={sidebarToggleLabel}
                title={sidebarToggleLabel}
              >
                {#if isSidebarCollapsed}
                  <span
                    class="kern-preline kern-preline--small flex min-w-0 flex-1 items-center gap-4 p-0 text-left"
                  >
                    {#if lawCrumbLabel}
                      <span class="max-w-3/5 shrink-0 truncate">
                        {lawCrumbLabel}
                      </span>
                    {/if}
                    {#if wizard.selectedVisOption}
                      <IconChevronRight
                        class="size-16 shrink-0"
                        aria-hidden="true"
                      />
                      <span class="truncate">
                        {wizard.selectedVisOption.name}
                      </span>
                    {/if}
                  </span>
                {/if}
                <span
                  class="kern-icon shrink-0 {isSidebarExpanded
                    ? 'kern-icon--keyboard-double-arrow-left'
                    : 'kern-icon--keyboard-double-arrow-right'} kern-icon--default"
                  aria-hidden="true"
                ></span>
              </button>
            {/if}
          </div>
        </div>
        {#if wizard.currentStep !== steps.length}
          <div class="vis-chat-header space-y-16">
            <div class="kern-progress">
              <label
                class="kern-label"
                class:hidden={wizard.currentStep === steps.length}
                for="progress1"
              >
                Schritt {wizard.currentStep} von {steps.length}
              </label>
              <progress
                id="progress1"
                value={wizard.currentStep}
                max={steps.length}
              ></progress>
            </div>
          </div>
        {/if}
        <!-- min-h-0 only on the final step: it scrolls its chat internally,
           while earlier steps overflow into #vis-chat's scrollbar -->
        <div
          class="flex-1 w-full flex flex-col gap-32 justify-center"
          class:min-h-0={wizard.currentStep === steps.length}
        >
          {#if wizard.currentStep === 1}
            <Step1 {examples} />
          {:else if wizard.currentStep === 2}
            <Step2 />
          {:else if wizard.currentStep === steps.length}
            <StepFinal expanded={isSidebarVisible} />
          {/if}
        </div>
      </div>
    </div>
    {#if showCanvas}
      <div
        id="vis-canvas"
        class={[
          "relative w-full h-full min-w-0 flex flex-col justify-center items-center bg-lavender-400",
          // Rounded towards the sidebar, so the canvas reads as a panel
          isSidebarVisible &&
            "overflow-hidden max-sm:rounded-t-lg sm:rounded-l-lg",
        ]}
      >
        {#if wizard.isLoading}
          <div class="flex w-full h-full items-center justify-center p-16">
            {@render loadingDiagramPlaceholder()}
          </div>
        {:else if wizard.mermaidSource}
          <CanvasViewer
            svg={diagramSvg}
            title={wizard.selectedVisOption
              ? `${wizard.selectedExample?.title ?? "Eigenes Vorhaben"}: ${wizard.selectedVisOption.name}`
              : "Visualisierung"}
            onFlip={canFlip ? flipDirection : undefined}
            keepView={keepDiagramView}
            onRender={(svgEl) => (legendLanes = extractLanes(svgEl))}
            hasNodeDetails={(key) => Object.hasOwn(wizard.nodeDetails, key)}
          >
            {#snippet nodePopover({ key, label, close })}
              {@const node = wizard.nodeDetails[key]}
              <div class="flex items-start justify-between gap-8">
                <h2 class="kern-heading-small p-0">{label}</h2>
                <button
                  type="button"
                  class="kern-btn kern-btn--tertiary kern-btn--only-icon -mr-8 -mt-8 shrink-0"
                  onclick={close}
                  aria-label="Details schließen"
                >
                  <span
                    class="kern-icon kern-icon--close kern-icon--default"
                    aria-hidden="true"
                  ></span>
                </button>
              </div>
              {#if typeof node?.details === "string"}
                <p class="kern-body mt-8">{node.details}</p>
              {:else if node?.details?.length}
                <ul class="kern-body mt-8 list-disc space-y-8 pl-20">
                  {#each node.details as item, index (index)}
                    <li>
                      {item.text}
                      {#if item.refs?.length}
                        —
                        {#each item.refs as ref, refIndex (ref.label)}
                          {#if refIndex > 0},
                          {/if}
                          <a href={ref.href} target="_blank" rel="noopener">
                            {ref.label}
                          </a>
                        {/each}
                      {/if}
                    </li>
                  {/each}
                </ul>
              {/if}
              {#if node?.refs?.length}
                <ul class="list-unstyled mt-8 flex flex-wrap gap-x-16 gap-y-4">
                  {#each node.refs as ref (ref.label)}
                    <li class="kern-body">
                      <a href={ref.href} target="_blank" rel="noopener">
                        {ref.label}
                      </a>
                    </li>
                  {/each}
                </ul>
              {/if}
            {/snippet}
            {#snippet bottomRight()}
              {#if legendLanes.length > 0 || showLegendSymbols || hasNodeDetails}
                <DiagramLegend
                  lanes={legendLanes}
                  showSymbols={showLegendSymbols}
                  showDetailsHint={hasNodeDetails}
                />
              {/if}
            {/snippet}
            {#snippet topRight()}
              <div class="flex gap-8 max-md:flex-col max-md:items-end">
                <button
                  type="button"
                  class="kern-btn kern-btn--secondary hover:bg-lavender-200 border-none bg-white shadow-md"
                  onclick={() => editDialogEl?.showModal()}
                >
                  <span
                    class="kern-icon kern-icon--edit kern-icon--default"
                    aria-hidden="true"
                  ></span>
                  <span class="kern-label">Bearbeiten</span>
                </button>
                <button
                  type="button"
                  class="kern-btn kern-btn--primary shadow-md"
                  onclick={() => saveDialogEl?.showModal()}
                >
                  <span
                    class="kern-icon kern-icon--download kern-icon--default"
                    aria-hidden="true"
                  ></span>
                  <span class="kern-label">Exportieren</span>
                </button>
              </div>
              {#if wizard.versions.length > 1}
                <div
                  class="kern-form-input w-280 bg-white p-8 rounded-sm shadow-md"
                >
                  <label class="kern-sr-only" for="diagram-version">
                    Version
                  </label>
                  <Select
                    items={versionItems}
                    bind:selected={
                      () =>
                        versionItems.find(
                          (item) => item.index === wizard.versionIndex,
                        ),
                      (item) => item && wizard.showVersion(item.index)
                    }
                    getLabel={versionLabel}
                    id="diagram-version"
                    class="w-full"
                  >
                    {#snippet option(item)}
                      <span class="shrink-0">v{item.index + 1}</span>
                      {#if item.label}
                        <span class="truncate kern-body--muted">
                          {item.label}
                        </span>
                      {/if}
                    {/snippet}
                  </Select>
                </div>
              {/if}
            {/snippet}
          </CanvasViewer>
          <dialog
            bind:this={saveDialogEl}
            class="kern-dialog"
            aria-labelledby="save-dialog-title"
            onclick={(event) => {
              if (event.target === saveDialogEl) saveDialogEl?.close();
            }}
          >
            <header class="kern-dialog__header">
              <h2
                id="save-dialog-title"
                class="kern-title kern-title--large mb-0"
              >
                Visualisierung exportieren
              </h2>
              <button
                type="button"
                class="kern-btn kern-btn--tertiary"
                onclick={() => saveDialogEl?.close()}
              >
                <span
                  class="kern-icon kern-icon--close kern-icon--default"
                  aria-hidden="true"
                ></span>
                <span class="kern-sr-only">Schließen</span>
              </button>
            </header>
            <section class="kern-dialog__body">
              {@render exportButtons()}
            </section>
          </dialog>
          <dialog
            bind:this={editDialogEl}
            class="kern-dialog"
            aria-labelledby="edit-dialog-title"
            onclick={(event) => {
              if (event.target === editDialogEl) editDialogEl?.close();
            }}
          >
            <header class="kern-dialog__header">
              <h2
                id="edit-dialog-title"
                class="kern-title kern-title--large mb-0"
              >
                Visualisierung in draw.io bearbeiten
              </h2>
              <button
                type="button"
                class="kern-btn kern-btn--tertiary"
                onclick={() => editDialogEl?.close()}
              >
                <span
                  class="kern-icon kern-icon--close kern-icon--default"
                  aria-hidden="true"
                ></span>
                <span class="kern-sr-only">Schließen</span>
              </button>
            </header>
            <section class="kern-dialog__body">
              <p class="kern-body mb-0">
                Sie werden nun zu <strong>draw.io</strong> weitergeleitet, um
                diese Visualisierung direkt <strong>anzupassen</strong> und zu
                <strong>erweitern</strong>. Die Nutzung ist ohne Login und
                datenschutzkonform möglich.
              </p>
              <p class="kern-body">
                Alternativ können Sie die Visualisierung exportieren und in
                einem anderen Tool Ihrer Wahl weiterbearbeiten.
              </p>
            </section>
            <footer class="kern-dialog__footer">
              <button
                type="button"
                class="kern-btn kern-btn--tertiary sm:basis-0"
                onclick={() => {
                  editDialogEl?.close();
                  saveDialogEl?.showModal();
                }}
              >
                <span class="kern-label">Datei exportieren</span>
              </button>
              <button
                type="button"
                class="kern-btn kern-btn--secondary sm:basis-0"
                onclick={() => editDialogEl?.close()}
              >
                <span class="kern-label">Abbrechen</span>
              </button>
              <a
                href={drawioUrl}
                target="_blank"
                rel="noreferrer"
                class="kern-btn kern-btn--primary sm:basis-0"
                onclick={() => editDialogEl?.close()}
              >
                <span class="kern-label">in Draw.io öffnen</span>
              </a>
            </footer>
          </dialog>
        {/if}
      </div>
    {/if}
  </div>
</main>

<style>
  #vis-chat :global(.step-heading) {
    margin-top: -2em;
  }

  /* Tailwind's preflight resets margin to 0, which breaks the browser
     default `margin: auto` that centers a `showModal()`-opened dialog. */
  dialog.kern-dialog {
    margin: auto;
  }
</style>
