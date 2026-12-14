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
 * `sent` events in the same shape as PostHog's own survey UI. It can't be
 * dismissed, only minimized to a pill and expanded again. Once sent, it shows
 * the survey's thank-you message (if enabled) until the user closes it.
 *
 * Register with: Alpine.data("survey", surveyData)
 */
export function surveyData() {
  let client: SurveyClient | undefined;

  return component({
    survey: null as Survey | null,
    open: false,
    // Collapsed into a pill at the bottom right; the answers so far are kept.
    minimized: false,
    // Sent; shows the thank-you message until the user closes it.
    completed: false,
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
        this.focusAnswers();
        return;
      }

      markInteracted(this.survey!.id);
      client?.capture("survey sent", {
        ...surveyProperties(this.survey!, this.responses),
        $survey_submission_id: crypto.randomUUID(),
        $survey_completed: true,
      });

      if (!this.survey!.appearance?.displayThankYouMessage) {
        this.close();
        return;
      }
      this.completed = true;
      // The focused submit button is gone, so move focus to the message.
      this.$nextTick(() => this.$refs.thankYouClose?.focus());
    },

    get thankYouHeader() {
      return (
        this.survey?.appearance?.thankYouMessageHeader ||
        "Vielen Dank für Ihr Feedback!"
      );
    },

    get thankYouDescription() {
      return this.survey?.appearance?.thankYouMessageDescription ?? "";
    },

    minimize() {
      this.minimized = true;
      this.$nextTick(() => this.$refs.pill?.focus());
    },

    expand() {
      this.minimized = false;
      this.focusAnswers();
    },

    /** Focuses the current question's first input once it is rendered. */
    focusAnswers() {
      this.$nextTick(() => {
        this.$refs.answers
          ?.querySelector<HTMLElement>("input, textarea")
          ?.focus();
      });
    },

    close() {
      this.open = false;
    },
  });
}
