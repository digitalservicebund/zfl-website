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

function makeSurvey(questions: Partial<SurveyQuestion>[]): Survey {
  return {
    id: SURVEY_ID,
    name: "Test survey",
    type: "api",
    start_date: "2026-01-01",
    end_date: null,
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
const button = (name: string) => page.getByRole("button", { name });
const alert = () => page.getByRole("alert");

beforeAll(() => {
  Alpine.data("survey", surveyData);
  Alpine.start();
});

afterEach(() => {
  document.body.innerHTML = "";
  localStorage.clear();
  client.getSurveys.mockReset();
  client.capture.mockReset();
});

describe("answering", () => {
  it("walks through the questions and sends the responses", async () => {
    await mount(twoQuestions);

    const first = region("Warum sind Sie hier?");
    await expect.element(first).toBeVisible();
    await expect.element(page.getByText("Frage 1 von 2")).toBeVisible();
    expect(client.capture).toHaveBeenCalledWith("survey shown", {
      $survey_id: SURVEY_ID,
      $survey_name: "Test survey",
    });

    await page.getByRole("checkbox", { name: "Arbeit" }).click();
    await button("Weiter").click();

    const second = region("Wer sind Sie?");
    await expect.element(second).toBeVisible();
    await expect.element(page.getByText("Frage 2 von 2")).toBeVisible();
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

  it("shows a text field for the open choice while it is selected", async () => {
    await mount(twoQuestions);
    const openChoice = page.getByRole("checkbox", { name: "Sonstiges" });
    const openText = page.getByRole("textbox", {
      name: "Sonstiges: bitte angeben",
    });

    await expect.element(openChoice).toBeVisible();
    await expect.element(openText).not.toBeInTheDocument();

    await openChoice.click();
    await openText.fill("Ein Projekt");
    await openChoice.click();
    await expect.element(openText).not.toBeInTheDocument();

    await openChoice.click();
    await openText.fill("Ein Projekt");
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

    await expect
      .element(page.getByText(/Frage \d von/))
      .not.toBeInTheDocument();
    await page.getByRole("textbox", { name: "Ihre Antwort" }).fill("Beispiele");
    await button("Senden").click();

    expect(client.capture).toHaveBeenLastCalledWith(
      "survey sent",
      expect.objectContaining({ $survey_response: "Beispiele" }),
    );
  });
});

describe("closing", () => {
  it("hides the survey and reports the partial answers when dismissed", async () => {
    await mount(twoQuestions);
    await page.getByRole("checkbox", { name: "Neugier" }).click();
    await button("Weiter").click();

    await button("Umfrage schließen").click();

    await expect.element(region("Wer sind Sie?")).not.toBeInTheDocument();
    expect(client.capture).toHaveBeenLastCalledWith(
      "survey dismissed",
      expect.objectContaining({
        $survey_response: ["Neugier"],
        $survey_partially_completed: true,
      }),
    );
  });

  it("isn't shown again once the user has interacted with it", async () => {
    localStorage.setItem(`hasInteractedWithSurvey_${SURVEY_ID}`, "true");
    await mount(twoQuestions);

    await expect.poll(() => client.getSurveys.mock.calls.length).toBe(1);
    await expect.element(button("Umfrage schließen")).not.toBeInTheDocument();
    expect(client.capture).not.toHaveBeenCalled();
  });
});
