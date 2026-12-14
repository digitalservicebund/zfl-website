// @vitest-environment jsdom
import type { Survey, SurveyQuestion } from "posthog-js";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { SurveyClient } from "./surveyClient";
import { surveyData } from "./surveyComponent";

const client = vi.hoisted(() => ({
  getSurveys: vi.fn(),
  capture: vi.fn(),
}));

vi.mock("./surveyClient", () => ({
  loadSurveyClient: () => Promise.resolve(client as SurveyClient),
}));

function makeSurvey(
  questions: Partial<SurveyQuestion>[],
  appearance: Survey["appearance"] = null,
): Survey {
  return {
    id: "survey-1",
    name: "Test survey",
    type: "api",
    start_date: "2026-01-01",
    end_date: null,
    appearance,
    questions: questions.map((q, i) => ({
      id: `q${i}`,
      question: `Q${i}`,
      ...q,
    })),
  } as unknown as Survey;
}

/** Creates the component, as Alpine would, with its magics stubbed. */
async function setup(survey: Survey) {
  client.getSurveys.mockImplementation((callback) =>
    callback([survey], { isLoaded: true }),
  );
  const answers = document.createElement("div");
  const component = Object.assign(surveyData(), {
    $nextTick: (callback: () => void) => callback(),
    $refs: { answers },
  });
  await component.init();
  return { component, answers };
}

describe("surveyData", () => {
  beforeEach(() => {
    localStorage.clear();
    client.capture.mockReset();
  });

  it("opens the first renderable survey and reports it as shown", async () => {
    const { component } = await setup(
      makeSurvey([{ type: "open" }, { type: "open" }]),
    );

    expect(component.open).toBe(true);
    expect(component.progress).toBe("Frage 1 von 2");
    expect(component.buttonText).toBe("Weiter");
    expect(client.capture).toHaveBeenCalledWith("survey shown", {
      $survey_id: "survey-1",
      $survey_name: "Test survey",
    });
  });

  it("stays closed if the user already interacted with the survey", async () => {
    localStorage.setItem("hasInteractedWithSurvey_survey-1", "true");
    const { component } = await setup(makeSurvey([{ type: "open" }]));

    expect(component.open).toBe(false);
    expect(client.capture).not.toHaveBeenCalled();
  });

  it("shows an error instead of advancing when a required answer is missing", async () => {
    const { component } = await setup(
      makeSurvey([{ type: "open" }, { type: "open" }]),
    );

    component.submit();

    expect(component.showError).toBe(true);
    expect(component.index).toBe(0);
  });

  it("skips an optional question without an answer", async () => {
    const { component } = await setup(
      makeSurvey([{ type: "open", optional: true }, { type: "open" }]),
    );

    component.submit();

    expect(component.index).toBe(1);
    expect(component.responses).toEqual({});
  });

  it("uses the open choice's text as the answer", async () => {
    const { component } = await setup(
      makeSurvey([
        {
          type: "single_choice",
          choices: ["Ja", "Nein", "Andere"],
          hasOpenChoice: true,
        },
      ]),
    );

    component.selected = "Andere";
    component.openText = "  Vielleicht ";
    expect(component.response()).toBe("Vielleicht");

    component.openText = "";
    expect(component.response()).toBe("Andere");
  });

  it("collects multiple choices as an array", async () => {
    const { component } = await setup(
      makeSurvey([{ type: "multiple_choice", choices: ["A", "B", "C"] }]),
    );

    expect(component.selected).toEqual([]);
    expect(component.response()).toBeUndefined();

    component.selected = ["A", "C"];
    expect(component.response()).toEqual(["A", "C"]);
  });

  it("resets the answer and focuses the first input on the next question", async () => {
    const { component, answers } = await setup(
      makeSurvey([
        { type: "open" },
        { type: "single_choice", choices: ["Ja", "Nein"] },
      ]),
    );
    const input = document.createElement("input");
    answers.append(input);
    document.body.append(answers);

    component.text = "Antwort";
    component.submit();

    expect(component.index).toBe(1);
    expect(component.text).toBe("");
    expect(component.selected).toBe("");
    expect(component.choices).toEqual(["Ja", "Nein"]);
    expect(component.buttonText).toBe("Senden");
    expect(document.activeElement).toBe(input);
  });

  it("sends all responses after the last question and closes for good", async () => {
    const { component } = await setup(
      makeSurvey([
        { type: "open" },
        { type: "single_choice", choices: ["Ja", "Nein"] },
      ]),
    );

    component.text = "Antwort";
    component.submit();
    component.selected = "Ja";
    component.submit();

    expect(component.open).toBe(false);
    expect(localStorage.getItem("hasInteractedWithSurvey_survey-1")).toBe(
      "true",
    );
    expect(client.capture).toHaveBeenLastCalledWith(
      "survey sent",
      expect.objectContaining({
        $survey_id: "survey-1",
        $survey_response: "Antwort",
        $survey_response_1: "Ja",
        $survey_response_q0: "Antwort",
        $survey_response_q1: "Ja",
        $survey_completed: true,
        $survey_submission_id: expect.any(String),
      }),
    );
  });

  it("shows the thank-you message after sending until it is closed", async () => {
    const { component } = await setup(
      makeSurvey([{ type: "open" }], {
        displayThankYouMessage: true,
        thankYouMessageHeader: "Danke!",
        thankYouMessageDescription: "Das hilft uns sehr.",
      }),
    );

    component.text = "Antwort";
    component.submit();

    expect(component.open).toBe(true);
    expect(component.completed).toBe(true);
    expect(component.thankYouHeader).toBe("Danke!");
    expect(component.thankYouDescription).toBe("Das hilft uns sehr.");
    expect(client.capture).toHaveBeenLastCalledWith(
      "survey sent",
      expect.anything(),
    );
    expect(localStorage.getItem("hasInteractedWithSurvey_survey-1")).toBe(
      "true",
    );

    component.close();

    expect(component.open).toBe(false);
  });

  it("falls back to a default thank-you header", async () => {
    const { component } = await setup(
      makeSurvey([{ type: "open" }], { displayThankYouMessage: true }),
    );

    expect(component.thankYouHeader).toBe("Vielen Dank für Ihr Feedback!");
    expect(component.thankYouDescription).toBe("");
  });

  it("minimizes and expands without losing progress", async () => {
    const { component } = await setup(
      makeSurvey([{ type: "open" }, { type: "open" }]),
    );

    component.text = "Antwort";
    component.submit();
    component.text = "Entwurf";
    component.minimize();

    expect(component.minimized).toBe(true);
    expect(component.open).toBe(true);
    expect(localStorage.length).toBe(0);
    expect(client.capture).toHaveBeenCalledTimes(1);

    component.expand();

    expect(component.minimized).toBe(false);
    expect(component.index).toBe(1);
    expect(component.text).toBe("Entwurf");
    expect(component.responses).toEqual({ q0: "Antwort" });
  });
});
