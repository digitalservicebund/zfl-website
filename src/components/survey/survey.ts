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

const storageKey = (surveyId: string) => `hasInteractedWithSurvey_${surveyId}`;

function hasInteracted(surveyId: string) {
  try {
    return localStorage.getItem(storageKey(surveyId)) !== null;
  } catch {
    return false;
  }
}

export function markInteracted(surveyId: string) {
  try {
    localStorage.setItem(storageKey(surveyId), "true");
  } catch {
    // Storage unavailable (e.g. blocked): the survey may show again.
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
  if (hasInteracted(survey.id)) {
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

export function orderedChoices(question: MultipleSurveyQuestion) {
  const choices = [...question.choices];
  if (!question.shuffleOptions) return choices;
  if (!question.hasOpenChoice) return fisherYatesShuffle(choices);
  const openChoice = choices.slice(-1);
  const shuffled = fisherYatesShuffle(choices.slice(0, -1));
  return [...shuffled, ...openChoice];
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
