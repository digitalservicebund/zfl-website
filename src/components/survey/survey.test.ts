import type {
  MultipleSurveyQuestion,
  Survey,
  SurveyCallback,
} from "posthog-js";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { choiceOrder, isOrderOf, loadSurveys, storageKey } from "./survey";
import type { SurveyClient } from "./surveyClient";

const surveys = [{ id: "survey-1" }] as Survey[];

function fakeClient(...isLoaded: (boolean | undefined)[]) {
  let call = 0;
  const getSurveys = vi.fn((callback: SurveyCallback) => {
    const loaded = isLoaded[Math.min(call++, isLoaded.length - 1)];
    callback(
      loaded ? surveys : [],
      loaded === undefined ? undefined : { isLoaded: loaded },
    );
  });
  const client: SurveyClient = { getSurveys, capture: vi.fn() };
  return { client, getSurveys };
}

describe("storageKey", () => {
  it("uses posthog-js's format, with the iteration once it is above 0", () => {
    expect(storageKey("seenSurvey_", { id: "s1" })).toBe("seenSurvey_s1");
    expect(storageKey("seenSurvey_", { id: "s1", current_iteration: 0 })).toBe(
      "seenSurvey_s1",
    );
    expect(
      storageKey("seenSurvey_", { id: "s1", current_iteration: null }),
    ).toBe("seenSurvey_s1");
    expect(storageKey("seenSurvey_", { id: "s1", current_iteration: 2 })).toBe(
      "seenSurvey_s1_2",
    );
  });
});

const choiceQuestion = (question: Partial<MultipleSurveyQuestion>) =>
  ({
    type: "multiple_choice",
    choices: ["A", "B", "C", "D"],
    ...question,
  }) as MultipleSurveyQuestion;

describe("choiceOrder", () => {
  it("keeps the order when the options aren't shuffled", () => {
    expect(choiceOrder(choiceQuestion({}))).toEqual([0, 1, 2, 3]);
  });

  it("shuffles all choice indexes", () => {
    vi.spyOn(Math, "random").mockReturnValue(0);
    try {
      const order = choiceOrder(choiceQuestion({ shuffleOptions: true }));
      expect(order).not.toEqual([0, 1, 2, 3]);
      expect([...order].sort()).toEqual([0, 1, 2, 3]);
    } finally {
      vi.restoreAllMocks();
    }
  });

  it("keeps the open choice last", () => {
    vi.spyOn(Math, "random").mockReturnValue(0);
    try {
      const order = choiceOrder(
        choiceQuestion({ shuffleOptions: true, hasOpenChoice: true }),
      );
      expect(order.at(-1)).toBe(3);
      expect(order.slice(0, -1)).not.toEqual([0, 1, 2]);
    } finally {
      vi.restoreAllMocks();
    }
  });
});

describe("isOrderOf", () => {
  const question = choiceQuestion({});

  it("accepts a permutation of the choice indexes", () => {
    expect(isOrderOf([2, 0, 3, 1], question)).toBe(true);
  });

  it("rejects anything else", () => {
    expect(isOrderOf(undefined, question)).toBe(false);
    expect(isOrderOf([0, 1, 2], question)).toBe(false);
    expect(isOrderOf([0, 1, 2, 3, 4], question)).toBe(false);
    expect(isOrderOf([0, 1, 1, 2], question)).toBe(false);
    expect(isOrderOf([0, 1, 2, 4], question)).toBe(false);
    expect(isOrderOf([0, 1, 2, 2.5], question)).toBe(false);
    expect(isOrderOf(["0", "1", "2", "3"], question)).toBe(false);
  });
});

describe("loadSurveys", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("returns the surveys right away when they are loaded", async () => {
    const { client, getSurveys } = fakeClient(true);

    await expect(loadSurveys(client)).resolves.toEqual(surveys);
    expect(getSurveys).toHaveBeenCalledOnce();
    expect(getSurveys).toHaveBeenCalledWith(expect.any(Function), true);
  });

  it("asks again every 500 ms until the surveys are loaded", async () => {
    const { client, getSurveys } = fakeClient(false, false, true);

    const result = loadSurveys(client);
    await vi.advanceTimersByTimeAsync(0);
    expect(getSurveys).toHaveBeenCalledTimes(1);

    await vi.advanceTimersByTimeAsync(499);
    expect(getSurveys).toHaveBeenCalledTimes(1);

    await vi.advanceTimersByTimeAsync(1);
    expect(getSurveys).toHaveBeenCalledTimes(2);

    await vi.advanceTimersByTimeAsync(500);
    await expect(result).resolves.toEqual(surveys);
    expect(getSurveys).toHaveBeenCalledTimes(3);
  });

  it("gives up after 10 attempts and returns the last answer", async () => {
    const { client, getSurveys } = fakeClient(false);

    const result = loadSurveys(client);
    await vi.runAllTimersAsync();

    await expect(result).resolves.toEqual([]);
    expect(getSurveys).toHaveBeenCalledTimes(10);
  });

  it("treats an answer without context as loaded", async () => {
    const { client, getSurveys } = fakeClient(undefined);

    const result = loadSurveys(client);
    await vi.runAllTimersAsync();

    await expect(result).resolves.toEqual([]);
    expect(getSurveys).toHaveBeenCalledOnce();
  });
});
