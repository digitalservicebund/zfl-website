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
    sessionStorage.clear();
    client.capture.mockReset();
  });

  it("opens the first renderable survey and reports it as shown", async () => {
    const { component } = await setup(
      makeSurvey([{ type: "open" }, { type: "open" }]),
    );

    expect(component.open).toBe(true);
    expect(component.index).toBe(0);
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
    component.openEndedText = "  Vielleicht ";
    expect(component.response()).toBe("Vielleicht");

    component.openEndedText = "";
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

    component.freeformText = "Antwort";
    component.submit();

    expect(component.index).toBe(1);
    expect(component.freeformText).toBe("");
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

    component.freeformText = "Antwort";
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

    component.freeformText = "Antwort";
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

    component.freeformText = "Antwort";
    component.submit();
    component.freeformText = "Entwurf";
    component.minimize();

    expect(component.minimized).toBe(true);
    expect(component.open).toBe(true);
    expect(localStorage.getItem("hasInteractedWithSurvey_survey-1")).toBeNull();
    expect(client.capture).toHaveBeenCalledTimes(1);

    component.expand();

    expect(component.minimized).toBe(false);
    expect(component.index).toBe(1);
    expect(component.freeformText).toBe("Entwurf");
    expect(component.responses).toEqual({ q0: "Antwort" });
  });
});

describe("step indicators", () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    client.capture.mockReset();
  });

  it("goes back to an earlier question with its answer", async () => {
    const { component } = await setup(
      makeSurvey([
        {
          type: "single_choice",
          choices: ["Ja", "Nein", "Andere"],
          hasOpenChoice: true,
        },
        { type: "open" },
      ]),
    );
    component.selected = "Andere";
    component.openEndedText = "Vielleicht";
    component.submit();
    component.freeformText = "Entwurf";

    component.goTo(0);

    expect(component.index).toBe(0);
    expect(component.selected).toBe("Andere");
    expect(component.openEndedText).toBe("Vielleicht");

    component.goTo(1);

    expect(component.index).toBe(1);
    expect(component.freeformText).toBe("Entwurf");
  });

  it("shows shuffled choices in the same order when going back", async () => {
    const { component } = await setup(
      makeSurvey([
        {
          type: "multiple_choice",
          choices: ["A", "B", "C", "D", "E", "F", "G", "H"],
          shuffleOptions: true,
        },
        { type: "open" },
      ]),
    );
    const shown = component.choices;
    component.selected = ["A"];
    component.submit();

    component.goTo(0);

    expect(component.choices).toEqual(shown);
  });

  it("doesn't skip ahead past a required question without an answer", async () => {
    const { component } = await setup(
      makeSurvey([{ type: "open" }, { type: "open" }, { type: "open" }]),
    );

    expect(component.canGoTo(1)).toBe(false);
    component.goTo(1);
    expect(component.index).toBe(0);

    component.freeformText = "Erste";
    expect(component.canGoTo(1)).toBe(true);
    // Question 1 is required and not answered yet
    expect(component.canGoTo(2)).toBe(false);

    component.goTo(1);
    expect(component.index).toBe(1);
    expect(component.responses).toEqual({ q0: "Erste" });
  });

  it("skips ahead past optional questions", async () => {
    const { component } = await setup(
      makeSurvey([
        { type: "open", optional: true },
        { type: "open", optional: true },
        { type: "open" },
      ]),
    );

    component.goTo(2);

    expect(component.index).toBe(2);
  });

  it("forgets an answer cleared before leaving the question", async () => {
    const { component } = await setup(
      makeSurvey([{ type: "open", optional: true }, { type: "open" }]),
    );
    component.freeformText = "Erste";
    component.submit();
    component.goTo(0);

    component.freeformText = "";
    component.goTo(1);

    expect(component.responses).toEqual({});
  });
});

describe("partial responses", () => {
  const partialSurvey = (questions: Partial<SurveyQuestion>[]) => ({
    ...makeSurvey(questions),
    enable_partial_responses: true,
  });
  const sentEvents = () =>
    client.capture.mock.calls.filter(([event]) => event === "survey sent");

  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    client.capture.mockReset();
  });

  it("sends the answers so far after each question, under one submission ID", async () => {
    const { component } = await setup(
      partialSurvey([{ type: "open" }, { type: "open" }]),
    );

    component.freeformText = "Erste";
    component.submit();

    expect(sentEvents()).toHaveLength(1);
    expect(sentEvents()[0][1]).toMatchObject({
      $survey_response_q0: "Erste",
      $survey_completed: false,
    });
    expect(localStorage.getItem("hasInteractedWithSurvey_survey-1")).toBe(
      "true",
    );

    component.freeformText = "Zweite";
    component.submit();

    const [partial, final] = sentEvents().map(([, properties]) => properties);
    expect(final).toMatchObject({
      $survey_response_q0: "Erste",
      $survey_response_q1: "Zweite",
      $survey_completed: true,
    });
    expect(final.$survey_submission_id).toBe(partial.$survey_submission_id);
  });

  it("sends nothing for a skipped question while nothing is answered", async () => {
    const { component } = await setup(
      partialSurvey([{ type: "open", optional: true }, { type: "open" }]),
    );

    component.submit();

    expect(component.index).toBe(1);
    expect(sentEvents()).toHaveLength(0);
    expect(localStorage.getItem("hasInteractedWithSurvey_survey-1")).toBeNull();
  });

  it("sends only after the last question when partial responses are off", async () => {
    const { component } = await setup(
      makeSurvey([{ type: "open" }, { type: "open" }]),
    );

    component.freeformText = "Erste";
    component.submit();

    expect(sentEvents()).toHaveLength(0);
    expect(localStorage.getItem("hasInteractedWithSurvey_survey-1")).toBeNull();
  });
});

describe("progress across pages", () => {
  const survey = () => ({
    ...makeSurvey([{ type: "open" }, { type: "open" }, { type: "open" }]),
    enable_partial_responses: true,
  });

  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    client.capture.mockReset();
  });

  it("resumes the run on the next page, minimized if it was", async () => {
    const { component: pageA } = await setup(survey());
    pageA.freeformText = "Erste";
    pageA.submit();
    pageA.minimize();
    client.capture.mockReset();

    const { component: pageB } = await setup(survey());

    expect(pageB.open).toBe(true);
    expect(pageB.minimized).toBe(true);
    expect(pageB.index).toBe(1);
    expect(pageB.responses).toEqual({ q0: "Erste" });
    expect(pageB.submissionId).toBe(pageA.submissionId);
    // Already reported as shown on page A
    expect(client.capture).not.toHaveBeenCalled();
  });

  it("restores an answer that wasn't submitted yet", async () => {
    const choices = makeSurvey([
      {
        type: "multiple_choice",
        choices: ["A", "B", "Andere"],
        hasOpenChoice: true,
      },
      { type: "open" },
    ]);
    const { component: pageA } = await setup(choices);
    pageA.selected = ["A", "Andere"];
    pageA.openEndedText = "Eigene";
    pageA.persist();

    const { component: pageB } = await setup(choices);

    expect(pageB.index).toBe(0);
    expect(pageB.selected).toEqual(["A", "Andere"]);
    expect(pageB.response()).toEqual(["A", "Eigene"]);

    pageB.submit();
    const { component: pageC } = await setup(choices);

    // The draft is cleared when moving to the next question
    expect(pageC.index).toBe(1);
    expect(pageC.freeformText).toBe("");
  });

  it("keeps the order of shuffled choices on the next page", async () => {
    const shuffled = (choices: string[]) =>
      makeSurvey([
        { type: "multiple_choice", choices, shuffleOptions: true },
        { type: "open" },
      ]);
    const choices = ["A", "B", "C", "D", "E", "F", "G", "H"];
    const { component: pageA } = await setup(shuffled(choices));

    const { component: pageB } = await setup(shuffled(choices));

    expect(pageB.choices).toEqual(pageA.choices);

    // Once a choice was added in PostHog, the stored order no longer fits
    const { component: pageC } = await setup(shuffled([...choices, "I"]));

    expect([...pageC.choices].sort()).toEqual([...choices, "I"]);
  });

  it("keeps the minimized state before any answer", async () => {
    const { component: pageA } = await setup(survey());
    pageA.minimize();

    const { component: pageB } = await setup(survey());

    expect(pageB.minimized).toBe(true);
    expect(pageB.index).toBe(0);
  });

  it("forgets the run once completed", async () => {
    const { component } = await setup(makeSurvey([{ type: "open" }]));
    component.freeformText = "Antwort";
    component.submit();

    expect(sessionStorage.length).toBe(0);
  });

  it("starts a new run in a new session, unless a response was sent", async () => {
    const { component: first } = await setup(
      makeSurvey([{ type: "open" }, { type: "open" }]),
    );
    first.freeformText = "Erste";
    first.submit();
    sessionStorage.clear();

    const { component: second } = await setup(
      makeSurvey([{ type: "open" }, { type: "open" }]),
    );

    expect(second.open).toBe(true);
    expect(second.index).toBe(0);
    expect(second.submissionId).not.toBe(first.submissionId);

    second.freeformText = "Erste";
    second.submit();
    second.freeformText = "Zweite";
    second.submit();
    sessionStorage.clear();

    const { component: third } = await setup(
      makeSurvey([{ type: "open" }, { type: "open" }]),
    );

    expect(third.open).toBe(false);
  });

  it("keeps its flags per iteration, so a new iteration shows again", async () => {
    const iteration = (current_iteration: number) => ({
      ...makeSurvey([{ type: "open" }]),
      current_iteration,
    });
    const { component } = await setup(iteration(1));
    component.freeformText = "Antwort";
    component.submit();

    expect(localStorage.getItem("hasInteractedWithSurvey_survey-1_1")).toBe(
      "true",
    );

    const { component: sameIteration } = await setup(iteration(1));
    expect(sameIteration.open).toBe(false);

    const { component: nextIteration } = await setup(iteration(2));
    expect(nextIteration.open).toBe(true);
  });

  it("hides the survey in a new session after a partial response", async () => {
    const { component } = await setup(survey());
    component.freeformText = "Erste";
    component.submit();
    sessionStorage.clear();

    const { component: nextSession } = await setup(survey());

    expect(nextSession.open).toBe(false);
  });
});
