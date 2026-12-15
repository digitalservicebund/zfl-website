import "@/styles/global.css";
import Alpine from "alpinejs";
import type { ContainerRenderOptions } from "astro/container";
import type { Survey, SurveyQuestion } from "posthog-js";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { commands, page } from "vitest/browser";
import type { SurveyClient } from "./surveyClient";
import { surveyData } from "./surveyComponent";

// Defined in vitest.browser.config.
declare module "vitest/browser" {
  interface BrowserCommands {
    renderAstro: (
      path: string,
      options?: ContainerRenderOptions,
    ) => Promise<string>;
  }
}

/*
 * Runs Survey.astro with Alpine and the site's CSS, so the markup, the Alpine
 * bindings and surveyComponent.ts are tested together. The PostHog client is
 * replaced by a fake that serves the survey each test sets up.
 */

const client = vi.hoisted(() => ({
  getSurveys: vi.fn(),
  capture: vi.fn(),
}));

vi.mock("./surveyClient", () => ({
  loadSurveyClient: () => Promise.resolve(client as SurveyClient),
}));

const SURVEY_ID = "survey-1";

function makeSurvey(
  questions: Partial<SurveyQuestion>[],
  appearance: Survey["appearance"] = null,
): Survey {
  return {
    id: SURVEY_ID,
    name: "Test survey",
    type: "api",
    start_date: "2026-01-01",
    end_date: null,
    appearance,
    questions: questions.map((q, i) => ({
      id: `q${i}`,
      question: `Frage ${i}`,
      ...q,
    })),
  } as unknown as Survey;
}

const twoQuestions = makeSurvey([
  {
    type: "multiple_choice",
    question: "Warum sind Sie hier?",
    choices: ["Neugier", "Arbeit", "Sonstiges"],
    hasOpenChoice: true,
  },
  {
    type: "single_choice",
    question: "Wer sind Sie?",
    choices: ["Legistin", "Presse"],
  },
]);

/** Renders the survey component, which then loads `survey` from the fake client. */
async function mount(survey: Survey) {
  client.getSurveys.mockImplementation((callback) =>
    callback([survey], { isLoaded: true }),
  );
  document.body.innerHTML = await commands.renderAstro(
    "/src/components/survey/Survey.astro",
  );
}

const region = (name: string) => page.getByRole("region", { name });
const button = (name: string | RegExp) => page.getByRole("button", { name });
const alert = () => page.getByRole("alert");

beforeAll(() => {
  Alpine.data("survey", surveyData);
  Alpine.start();
});

afterEach(() => {
  document.body.innerHTML = "";
  localStorage.clear();
  sessionStorage.clear();
  client.getSurveys.mockReset();
  client.capture.mockReset();
});

describe("answering", () => {
  it("walks through the questions and sends the responses", async () => {
    await mount(twoQuestions);

    const first = region("Warum sind Sie hier?");
    await expect.element(first).toBeVisible();
    await expect
      .element(button("Frage 1 von 2"))
      .toHaveAttribute("aria-current", "step");
    expect(client.capture).toHaveBeenCalledWith("survey shown", {
      $survey_id: SURVEY_ID,
      $survey_name: "Test survey",
    });

    await page.getByRole("checkbox", { name: "Arbeit" }).click();
    await button("Weiter").click();

    const second = region("Wer sind Sie?");
    await expect.element(second).toBeVisible();
    await expect
      .element(button("Frage 2 von 2"))
      .toHaveAttribute("aria-current", "step");
    // Focus moves to the new question's first input
    await expect
      .element(page.getByRole("radio", { name: "Legistin" }))
      .toHaveFocus();

    await page.getByRole("radio", { name: "Presse" }).click();
    await button("Senden").click();

    await expect.element(second).not.toBeInTheDocument();
    expect(client.capture).toHaveBeenLastCalledWith(
      "survey sent",
      expect.objectContaining({
        $survey_response: ["Arbeit"],
        $survey_response_1: "Presse",
        $survey_completed: true,
      }),
    );
    expect(localStorage.getItem(`hasInteractedWithSurvey_${SURVEY_ID}`)).toBe(
      "true",
    );
  });

  it("asks for an answer before moving on", async () => {
    await mount(twoQuestions);

    await button("Weiter").click();

    await expect.element(alert()).toBeVisible();
    await expect.element(region("Warum sind Sie hier?")).toBeVisible();

    await page.getByRole("checkbox", { name: "Neugier" }).click();
    await button("Weiter").click();

    await expect.element(region("Wer sind Sie?")).toBeVisible();
    // Role queries skip hidden elements, so a hidden alert isn't found
    await expect.element(alert()).not.toBeInTheDocument();
  });

  it("marks optional questions and lets the user skip them", async () => {
    await mount(
      makeSurvey([
        {
          type: "multiple_choice",
          question: "Warum sind Sie hier?",
          choices: ["Neugier", "Arbeit"],
          optional: true,
        },
        { type: "open", question: "Was fehlt Ihnen?" },
      ]),
    );

    const optional = page.getByText("- Optional");
    await expect.element(optional).toBeVisible();

    await button("Weiter").click();

    await expect.element(region("Was fehlt Ihnen?")).toBeVisible();
    await expect.element(alert()).not.toBeInTheDocument();
    await expect.element(optional).not.toBeVisible();

    await page.getByRole("textbox", { name: "Ihre Antwort" }).fill("Beispiele");
    await button("Senden").click();

    const sent = client.capture.mock.lastCall!;
    expect(sent[0]).toBe("survey sent");
    expect(sent[1]).toMatchObject({ $survey_response_1: "Beispiele" });
    expect(sent[1]).not.toHaveProperty("$survey_response");
  });

  it("shows a text field for the open choice while it is selected", async () => {
    await mount(twoQuestions);
    const openChoice = page.getByRole("checkbox", { name: "Sonstiges" });
    const openEndedText = page.getByRole("textbox", {
      name: "Sonstiges: bitte angeben",
    });

    await expect.element(openChoice).toBeVisible();
    await expect.element(openEndedText).not.toBeInTheDocument();

    await openChoice.click();
    await openEndedText.fill("Ein Projekt");
    await openChoice.click();
    await expect.element(openEndedText).not.toBeInTheDocument();

    await openChoice.click();
    await openEndedText.fill("Ein Projekt");
    await button("Weiter").click();
    await page.getByRole("radio", { name: "Presse" }).click();
    await button("Senden").click();

    expect(client.capture).toHaveBeenLastCalledWith(
      "survey sent",
      expect.objectContaining({ $survey_response: ["Ein Projekt"] }),
    );
  });

  it("takes free text for an open question", async () => {
    await mount(makeSurvey([{ type: "open", question: "Was fehlt Ihnen?" }]));

    await expect.element(button(/Frage \d von/)).not.toBeInTheDocument();
    await page.getByRole("textbox", { name: "Ihre Antwort" }).fill("Beispiele");
    await button("Senden").click();

    expect(client.capture).toHaveBeenLastCalledWith(
      "survey sent",
      expect.objectContaining({ $survey_response: "Beispiele" }),
    );
  });
});

describe("step indicators", () => {
  it("are styled as 48x8 bars, the current one fully opaque", async () => {
    await mount(twoQuestions);
    await expect.element(button("Frage 2 von 2")).toBeVisible();

    const bars = [1, 2].map(
      (n) => button(`Frage ${n} von 2`).element().firstElementChild!,
    );
    const [current, next] = bars.map((bar) => getComputedStyle(bar));
    expect(bars[0].getBoundingClientRect()).toMatchObject({
      width: 48,
      height: 8,
    });
    expect(current.backgroundColor).toBe("rgb(121, 120, 190)");
    expect(current.opacity).toBe("1");
    expect(next.opacity).toBe("0.3");
    expect(
      bars[1].getBoundingClientRect().left -
        bars[0].getBoundingClientRect().right,
    ).toBe(8);
  });

  it("go back, and forward only once the required answer is given", async () => {
    await mount(twoQuestions);
    const first = button("Frage 1 von 2");
    const second = button("Frage 2 von 2");

    await expect.element(second).toBeDisabled();
    await page.getByRole("checkbox", { name: "Arbeit" }).click();
    await expect.element(second).toBeEnabled();

    await second.click();
    await expect.element(region("Wer sind Sie?")).toBeVisible();

    await first.click();
    await expect.element(region("Warum sind Sie hier?")).toBeVisible();
    await expect
      .element(page.getByRole("checkbox", { name: "Arbeit" }))
      .toBeChecked();
  });
});

describe("thank-you message", () => {
  it("replaces the survey after sending and can be closed", async () => {
    await mount(
      makeSurvey([{ type: "open", question: "Was fehlt Ihnen?" }], {
        displayThankYouMessage: true,
        thankYouMessageHeader: "Danke für Ihr Feedback.",
        thankYouMessageDescription: "Das hilft uns sehr.",
      }),
    );

    await page.getByRole("textbox", { name: "Ihre Antwort" }).fill("Beispiele");
    await button("Senden").click();

    await expect.element(region("Was fehlt Ihnen?")).not.toBeInTheDocument();
    const thanks = alert();
    await expect.element(thanks).toBeVisible();
    await expect.element(thanks).toMatchTextContent("Danke für Ihr Feedback.");
    await expect.element(thanks).toMatchTextContent("Das hilft uns sehr.");
    const closeButton = button("Hinweis schließen");
    await expect.element(closeButton).toHaveFocus();

    await closeButton.click();

    await expect.element(thanks).not.toBeInTheDocument();
  });

  it("isn't shown if disabled in PostHog", async () => {
    await mount(makeSurvey([{ type: "open", question: "Was fehlt Ihnen?" }]));

    await page.getByRole("textbox", { name: "Ihre Antwort" }).fill("Beispiele");
    await button("Senden").click();

    await expect.element(region("Was fehlt Ihnen?")).not.toBeInTheDocument();
    await expect.element(alert()).not.toBeInTheDocument();
  });
});

describe("minimizing", () => {
  it("collapses into a pill and expands where the user left off", async () => {
    await mount(twoQuestions);
    await page.getByRole("checkbox", { name: "Neugier" }).click();
    await button("Weiter").click();
    await page.getByRole("radio", { name: "Presse" }).click();

    await button("Umfrage minimieren").click();

    await expect.element(region("Wer sind Sie?")).not.toBeInTheDocument();
    const pill = button("Umfrage fortsetzen");
    await expect.element(pill).toBeVisible();
    await expect.element(pill).toHaveFocus();
    const { right, bottom } = pill.element().getBoundingClientRect();
    expect(window.innerWidth - right).toBe(16);
    expect(window.innerHeight - bottom).toBe(16);

    await pill.click();

    await expect.element(region("Wer sind Sie?")).toBeVisible();
    await expect.element(pill).not.toBeInTheDocument();
    await expect
      .element(page.getByRole("radio", { name: "Presse" }))
      .toBeChecked();
    await expect
      .element(page.getByRole("radio", { name: "Legistin" }))
      .toHaveFocus();
    // Minimizing isn't an interaction that hides the survey for good
    expect(
      localStorage.getItem(`hasInteractedWithSurvey_${SURVEY_ID}`),
    ).toBeNull();
    expect(client.capture).toHaveBeenCalledTimes(1);
  });
});

describe("across pages", () => {
  it("keeps answers that weren't submitted yet", async () => {
    await mount(twoQuestions);
    await page.getByRole("checkbox", { name: "Sonstiges" }).click();
    await page
      .getByRole("textbox", { name: "Sonstiges: bitte angeben" })
      .fill("Ein Projekt");
    await page.getByRole("checkbox", { name: "Arbeit" }).click();

    // A new page: the component starts over from sessionStorage
    document.body.innerHTML = "";
    await mount(twoQuestions);

    await expect
      .element(page.getByRole("checkbox", { name: "Arbeit" }))
      .toBeChecked();
    await expect
      .element(page.getByRole("checkbox", { name: "Sonstiges" }))
      .toBeChecked();
    await expect
      .element(page.getByRole("textbox", { name: "Sonstiges: bitte angeben" }))
      .toHaveValue("Ein Projekt");
  });
});

describe("closing", () => {
  it("has no close button", async () => {
    await mount(twoQuestions);

    await expect.element(region("Warum sind Sie hier?")).toBeVisible();
    await expect.element(button(/schließen/)).not.toBeInTheDocument();
  });

  it("isn't shown again once the user has interacted with it", async () => {
    localStorage.setItem(`hasInteractedWithSurvey_${SURVEY_ID}`, "true");
    await mount(twoQuestions);

    await expect.poll(() => client.getSurveys.mock.calls.length).toBe(1);
    await expect.element(button("Umfrage minimieren")).not.toBeInTheDocument();
    await expect.element(button("Umfrage fortsetzen")).not.toBeInTheDocument();
    expect(client.capture).not.toHaveBeenCalled();
  });
});
