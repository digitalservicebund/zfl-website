import type { AlpineComponent } from "alpinejs";
import type { Survey, SurveyQuestion } from "posthog-js";
import {
  isChoiceQuestion,
  isRenderable,
  loadSurveys,
  markInteracted,
  orderedChoices,
  surveyProperties,
  type Responses,
  type SurveyResponse,
} from "./survey";
import { loadSurveyClient, type SurveyClient } from "./surveyClient";

/** Types `this` (incl. Alpine magics) inside the component's methods. */
function component<T extends { [K in keyof T]: T[K] }>(
  data: AlpineComponent<T>,
) {
  return data;
}

/**
 * Alpine.js component for Survey.astro. Loads the first survey it can
 * display, shows its questions one at a time and reports `survey shown`/
 * `sent`/`dismissed` events in the same shape as PostHog's own survey UI.
 *
 * Register with: Alpine.data("survey", surveyData)
 */
export function surveyData() {
  let client: SurveyClient | undefined;

  return component({
    survey: null as Survey | null,
    open: false,
    index: 0,
    responses: {} as Responses,
    // Stored rather than a getter, which would reshuffle on every render.
    choices: [] as string[],
    // Radio buttons bind a string, checkboxes an array.
    selected: "" as string | string[],
    openText: "",
    text: "",
    showError: false,

    async init() {
      client = await loadSurveyClient();
      const survey = (await loadSurveys(client)).find(isRenderable);
      if (!survey) return;
      this.survey = survey;
      this.showQuestion(0);
      this.open = true;
      client.capture("survey shown", {
        $survey_id: survey.id,
        $survey_name: survey.name,
      });
    },

    // Explicit return type: inference through Alpine's `this` typing fails.
    get question(): SurveyQuestion {
      return this.survey!.questions[this.index];
    },

    get isChoice() {
      return isChoiceQuestion(this.question);
    },

    get isSingle() {
      return this.question.type === "single_choice";
    },

    get isLast() {
      return this.index === this.survey!.questions.length - 1;
    },

    get progress() {
      const total = this.survey!.questions.length;
      return total > 1 ? `Frage ${this.index + 1} von ${total}` : "";
    },

    get buttonText() {
      return this.question.buttonText || (this.isLast ? "Senden" : "Weiter");
    },

    isOpenChoice(choice: string) {
      const question = this.question;
      return (
        isChoiceQuestion(question) &&
        !!question.hasOpenChoice &&
        choice === this.choices.at(-1)
      );
    },

    isSelected(choice: string) {
      return Array.isArray(this.selected)
        ? this.selected.includes(choice)
        : this.selected === choice;
    },

    showQuestion(index: number) {
      this.index = index;
      const question = this.question;
      this.choices = isChoiceQuestion(question) ? orderedChoices(question) : [];
      this.selected = this.isSingle ? "" : [];
      this.openText = "";
      this.text = "";
      this.showError = false;
    },

    /** The current question's answer, or `undefined` if there is none. */
    response(): SurveyResponse | undefined {
      if (!this.isChoice) return this.text.trim() || undefined;
      const resolve = (choice: string) =>
        (this.isOpenChoice(choice) && this.openText.trim()) || choice;
      if (!Array.isArray(this.selected)) {
        return this.selected ? resolve(this.selected) : undefined;
      }
      return this.selected.length > 0 ? this.selected.map(resolve) : undefined;
    },

    submit() {
      const question = this.question;
      const response = this.response();
      if (response === undefined && !question.optional) {
        this.showError = true;
        return;
      }
      if (response !== undefined && question.id) {
        this.responses[question.id] = response;
      }

      if (!this.isLast) {
        this.showQuestion(this.index + 1);
        this.$nextTick(() => {
          this.$refs.answers
            ?.querySelector<HTMLElement>("input, textarea")
            ?.focus();
        });
        return;
      }

      this.close();
      client?.capture("survey sent", {
        ...surveyProperties(this.survey!, this.responses),
        $survey_submission_id: crypto.randomUUID(),
        $survey_completed: true,
      });
    },

    dismiss() {
      this.close();
      client?.capture("survey dismissed", {
        ...surveyProperties(this.survey!, this.responses),
        $survey_partially_completed: Object.keys(this.responses).length > 0,
      });
    },

    close() {
      this.open = false;
      markInteracted(this.survey!.id);
    },
  });
}
