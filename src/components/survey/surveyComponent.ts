import type { AlpineComponent } from "alpinejs";
import type { Survey, SurveyQuestion } from "posthog-js";
import {
  choiceOrder,
  clearProgress,
  isChoiceQuestion,
  isOrderOf,
  isRenderable,
  loadProgress,
  loadSurveys,
  markInteracted,
  saveProgress,
  surveyProperties,
  type Responses,
  type SurveyResponse,
} from "./survey";
import { loadSurveyClient, type SurveyClient } from "./surveyClient";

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
 * Every page load is a new start, so the run in progress (submission ID,
 * answers so far, current question, minimized state) is kept in
 * sessionStorage and resumed on the next page of the same tab (see
 * `survey.ts`).
 *
 * With "Response collection: Any question" in PostHog
 * (`enable_partial_responses`), every answered question sends a `survey sent`
 * event with all answers so far and `$survey_completed: false`; PostHog merges
 * the events of one run by their shared `$survey_submission_id`. Otherwise,
 * only the last question sends.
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
    // Random ID shared by all `survey sent` events of this run.
    submissionId: "",
    responses: {} as Responses,
    // Stored rather than a getter, which would reshuffle on every render.
    choices: [] as string[],
    // Choice order per question index, shuffled once per run, so going back
    // to a question shows its choices in the same order.
    choiceOrders: {} as Record<number, number[]>,
    // Radio buttons bind a string, checkboxes an array.
    selected: "" as string | string[],
    openEndedText: "",
    freeformText: "",
    showError: false,

    async init() {
      client = await loadSurveyClient();
      const survey = (await loadSurveys(client)).find(isRenderable);
      if (!survey) return;
      this.survey = survey;

      const progress = loadProgress(survey);
      if (progress) {
        this.submissionId = progress.submissionId;
        this.responses = progress.responses;
        this.minimized = progress.minimized;
        this.choiceOrders = progress.choiceOrders;
        this.showQuestion(progress.index);
        const { selected, openEndedText, freeformText } = progress.draft;
        // Radio buttons bind a string, checkboxes an array.
        if (Array.isArray(selected) !== this.isSingle) this.selected = selected;
        this.openEndedText = openEndedText;
        this.freeformText = freeformText;
      } else {
        this.submissionId = crypto.randomUUID();
        this.showQuestion(0);
        this.persist();
        client.capture("survey shown", {
          $survey_id: survey.id,
          $survey_name: survey.name,
        });
      }
      this.open = true;
    },

    /**
     * Keeps the run in progress for the next page in this tab, incl. the
     * current question's answer before it is submitted. Called on every
     * change of the answer fields (see Survey.astro), on every step and on
     * minimize/expand.
     */
    persist() {
      if (!this.survey) return;
      saveProgress(this.survey, {
        submissionId: this.submissionId,
        index: this.index,
        responses: this.responses,
        draft: {
          selected: this.selected,
          openEndedText: this.openEndedText,
          freeformText: this.freeformText,
        },
        minimized: this.minimized,
        choiceOrders: this.choiceOrders,
      });
    },

    /**
     * Sends the answers so far. A partial send without any answer is skipped,
     * as PostHog stores a response only once a question is answered.
     */
    send(completed: boolean) {
      if (!completed && Object.keys(this.responses).length === 0) return;
      markInteracted(this.survey!);
      client?.capture("survey sent", {
        ...surveyProperties(this.survey!, this.responses),
        $survey_submission_id: this.submissionId,
        $survey_completed: completed,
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

    get buttonText() {
      return this.question.buttonText || (this.isLast ? "Senden" : "Weiter");
    },

    get answerTypeHint(): string | undefined {
      const hints: Partial<Record<SurveyQuestion["type"], string>> = {
        multiple_choice: "Mehrfachauswahl möglich",
      };
      return hints[this.question.type];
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

    /** Shows the question at `index` with its earlier answer, if any. */
    showQuestion(index: number) {
      this.index = index;
      const question = this.question;
      this.choices = [];
      if (isChoiceQuestion(question)) {
        const stored = this.choiceOrders[index];
        const order = isOrderOf(stored, question)
          ? stored
          : choiceOrder(question);
        this.choiceOrders[index] = order;
        this.choices = order.map((i) => question.choices[i]);
      }
      this.selected = this.isSingle ? "" : [];
      this.openEndedText = "";
      this.freeformText = "";
      this.showError = false;

      const saved = question.id ? this.responses[question.id] : undefined;
      if (saved === undefined) return;
      if (!this.isChoice) {
        this.freeformText = String(saved);
        return;
      }
      // An answer that isn't one of the choices is the open choice's text.
      const choiceOf = (answer: string) => {
        if (this.choices.includes(answer)) return answer;
        this.openEndedText = answer;
        return this.choices.at(-1)!;
      };
      this.selected = Array.isArray(saved)
        ? saved.map(choiceOf)
        : choiceOf(saved);
    },

    /** Stores the current question's answer, or forgets a cleared one. */
    keepResponse() {
      const id = this.question.id;
      if (!id) return;
      const response = this.response();
      if (response === undefined) delete this.responses[id];
      else this.responses[id] = response;
    },

    /**
     * Whether the step indicator for question `index` can be used: earlier
     * questions always, later ones only if no required question in between,
     * the current one included, is left without an answer.
     */
    canGoTo(index: number) {
      return this.survey!.questions.slice(this.index, index).every(
        (question, i) =>
          question.optional ||
          (i === 0
            ? this.response()
            : question.id && this.responses[question.id]) !== undefined,
      );
    },

    /** Moves to another question, keeping the current answer. */
    goTo(index: number) {
      if (index === this.index || !this.canGoTo(index)) return;
      this.keepResponse();
      if (this.survey!.enable_partial_responses) this.send(false);
      this.showQuestion(index);
      this.persist();
      this.focusAnswers();
    },

    /** The current question's answer, or `undefined` if there is none. */
    response(): SurveyResponse | undefined {
      if (!this.isChoice) return this.freeformText.trim() || undefined;
      const resolve = (choice: string) =>
        (this.isOpenChoice(choice) && this.openEndedText.trim()) || choice;
      if (!Array.isArray(this.selected)) {
        return this.selected ? resolve(this.selected) : undefined;
      }
      return this.selected.length > 0 ? this.selected.map(resolve) : undefined;
    },

    submit() {
      if (this.response() === undefined && !this.question.optional) {
        this.showError = true;
        return;
      }
      this.keepResponse();

      if (!this.isLast) {
        if (this.survey!.enable_partial_responses) this.send(false);
        this.showQuestion(this.index + 1);
        this.persist();
        this.focusAnswers();
        return;
      }

      this.send(true);
      clearProgress(this.survey!);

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
      this.persist();
      this.$nextTick(() => this.$refs.pill?.focus());
    },

    expand() {
      this.minimized = false;
      this.persist();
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
