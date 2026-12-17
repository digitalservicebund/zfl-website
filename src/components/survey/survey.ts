import {
  type MultipleSurveyQuestion,
  type Properties,
  type Survey,
  type SurveyQuestion,
} from "posthog-js";
import type { SurveyClient } from "./surveyClient";

export type SurveyResponse = string | string[];
export type Responses = Record<string, SurveyResponse>;

const SUPPORTED_QUESTION_TYPES = new Set<string>([
  "single_choice",
  "multiple_choice",
  "open",
]);

/**
 * Keys stored in the browser:
 * - hasInteracted (localStorage): saved once the user responds to at least one
 *   survey question. when present, the survey won't be shown to the user.
 * - surveyProgress (sessionStorage): saved once the user interacts with the
 *   survey. Contains: sent answers, selected answers to current question,
 *   minimized state, submission ID, choice order of each question shown.
 */

type SurveyIteration = Pick<Survey, "id" | "current_iteration">;

export function storageKey(prefix: string, survey: SurveyIteration) {
  const iteration = survey.current_iteration;
  return iteration && iteration > 0
    ? `${prefix}${survey.id}_${iteration}`
    : `${prefix}${survey.id}`;
}

const interactedKey = (survey: SurveyIteration) =>
  storageKey("hasInteractedWithSurvey_", survey);
const progressKey = (survey: SurveyIteration) =>
  storageKey("surveyProgress_", survey);

function hasInteracted(survey: SurveyIteration) {
  try {
    return localStorage.getItem(interactedKey(survey)) !== null;
  } catch {
    return false;
  }
}

function setFlag(key: string) {
  try {
    localStorage.setItem(key, "true");
  } catch {
    // Storage unavailable
  }
}

export function markInteracted(survey: SurveyIteration) {
  setFlag(interactedKey(survey));
}

export interface SurveyDraft {
  selected: string | string[];
  openEndedText: string;
  freeformText: string;
}

export interface SurveyProgress {
  submissionId: string;
  index: number;
  responses: Responses;
  draft: SurveyDraft;
  minimized: boolean;
  // Display order of the choices per question index (see `choiceOrder`).
  choiceOrders: Record<number, number[]>;
}

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

function isDraft(value: unknown): value is SurveyDraft {
  return (
    isObject(value) &&
    (typeof value.selected === "string" ||
      (Array.isArray(value.selected) &&
        value.selected.every((s) => typeof s === "string"))) &&
    typeof value.openEndedText === "string" &&
    typeof value.freeformText === "string"
  );
}

function isProgress(value: unknown): value is SurveyProgress {
  return (
    isObject(value) &&
    typeof value.submissionId === "string" &&
    typeof value.index === "number" &&
    isObject(value.responses) &&
    isDraft(value.draft) &&
    typeof value.minimized === "boolean" &&
    // Each order is checked against its question when shown (see `isOrderOf`).
    isObject(value.choiceOrders)
  );
}

export function loadProgress(survey: Survey): SurveyProgress | null {
  try {
    const stored = sessionStorage.getItem(progressKey(survey));
    const progress: unknown = stored && JSON.parse(stored);
    if (
      isProgress(progress) &&
      Number.isInteger(progress.index) &&
      progress.index >= 0 &&
      progress.index < survey.questions.length
    ) {
      return progress;
    }
  } catch {
    // Storage unavailable or invalid JSON: start over.
  }
  return null;
}

export function saveProgress(
  survey: SurveyIteration,
  progress: SurveyProgress,
) {
  try {
    sessionStorage.setItem(progressKey(survey), JSON.stringify(progress));
  } catch {
    // Storage unavailable: progress is lost on the next page.
  }
}

export function clearProgress(survey: SurveyIteration) {
  try {
    sessionStorage.removeItem(progressKey(survey));
  } catch {
    // Storage unavailable
  }
}

export function isChoiceQuestion(
  question: SurveyQuestion,
): question is MultipleSurveyQuestion {
  return (
    question.type === "single_choice" || question.type === "multiple_choice"
  );
}

export function isRenderable(survey: Survey) {
  if (survey.type !== "api") {
    console.log("wrong survey type: ", survey.type);
    return false;
  }
  if (!survey.start_date) {
    console.log("survey not launched yet: ", survey.id);
    return false;
  }
  if (survey.end_date) {
    console.log("survey already stopped: ", survey.end_date);
    return false;
  }
  if (survey.questions.length === 0) {
    console.log("survey has no questions: ", survey.id);
    return false;
  }
  const unsupported = survey.questions.find(
    (q) => !SUPPORTED_QUESTION_TYPES.has(q.type),
  );
  if (unsupported) {
    console.log("unsupported question type: ", unsupported.type);
    return false;
  }
  if (hasInteracted(survey) && !loadProgress(survey)) {
    console.log("user already interacted with survey: ", survey.id);
    return false;
  }
  return true;
}

const getSurveysOnce = (client: SurveyClient) => {
  return new Promise<{ surveys: Survey[]; isLoaded: boolean }>((resolve) => {
    client.getSurveys(
      (surveys, context) =>
        resolve({ surveys, isLoaded: context?.isLoaded !== false }),
      true,
    );
  });
};

export async function loadSurveys(client: SurveyClient): Promise<Survey[]> {
  const RETRY_DELAY_MS = 500;
  const MAX_ATTEMPTS = 10;

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    const { surveys, isLoaded } = await getSurveysOnce(client);
    if (isLoaded || attempt === MAX_ATTEMPTS) return surveys;
    await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS));
  }
  return [];
}

function fisherYatesShuffle<T>(inputArray: T[]) {
  const arr = [...inputArray];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Display order of a question's choices, as indexes into `choices`: shuffled
 * if `shuffleOptions` is set, but with the open choice always last.
 */
export function choiceOrder(question: MultipleSurveyQuestion): number[] {
  const order = question.choices.map((_, i) => i);
  if (!question.shuffleOptions) return order;
  if (!question.hasOpenChoice) return fisherYatesShuffle(order);
  const openChoice = order.pop()!;
  return [...fisherYatesShuffle(order), openChoice];
}

/**
 * Whether a stored order still fits the question, i.e. is a permutation of
 * its choice indexes. Not the case once its choices were added or removed in
 * PostHog.
 */
export function isOrderOf(order: unknown, question: MultipleSurveyQuestion) {
  const count = question.choices.length;
  return (
    Array.isArray(order) &&
    order.length === count &&
    order.every((i) => Number.isInteger(i) && i >= 0 && i < count) &&
    new Set(order).size === count
  );
}

/**
 * Event properties in the shape PostHog's own survey UI sends, so responses
 * show up in PostHog's survey results: per-question keys
 * (`$survey_response_<questionId>`), legacy index keys (`$survey_response`,
 * `$survey_response_1`, …) and `$survey_questions`.
 */
export function surveyProperties(
  survey: Survey,
  responses: Responses,
): Properties {
  const properties: Properties = {
    $survey_id: survey.id,
    $survey_name: survey.name,
    $survey_questions: survey.questions.map((q) => ({
      id: q.id,
      question: q.question,
      response: (q.id && responses[q.id]) ?? null,
    })),
  };
  if (survey.current_iteration) {
    properties.$survey_iteration = survey.current_iteration;
    properties.$survey_iteration_start_date =
      survey.current_iteration_start_date;
  }
  survey.questions.forEach((q, index) => {
    const response = q.id ? responses[q.id] : undefined;
    if (response === undefined) return;
    properties[`$survey_response_${q.id}`] = response;
    properties[index === 0 ? "$survey_response" : `$survey_response_${index}`] =
      response;
  });
  return properties;
}
