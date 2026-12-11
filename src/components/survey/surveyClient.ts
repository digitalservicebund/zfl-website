import { isDevelopment, isProduction } from "@/config/stage";
import type { PostHog, Survey } from "posthog-js";
import mockApiData from "./mockApiData.json";

export type SurveyClient = Pick<PostHog, "getSurveys" | "capture">;

const mockSurveyClient: SurveyClient = {
  getSurveys(callback) {
    callback(mockApiData.surveys as unknown as Survey[], { isLoaded: true });
  },
  capture(event, properties) {
    console.info(`[PostHog mock] ${event}`, properties);
    return undefined;
  },
};

export async function loadSurveyClient(): Promise<SurveyClient> {
  if (isProduction || isDevelopment) {
    return (await import("posthog-js")).default;
  }
  return mockSurveyClient;
}
