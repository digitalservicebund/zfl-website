import { isProduction } from "./stage";

export const posthogKey = isProduction
  ? "phc_BqKtG4bqKnrrhuUrplewJAgKOWxcm9ZE2W95HPYzbee"
  : "phc_mock_posthog_key";
export const apiHost = "/ph-relay";
export const uiHost = "https://eu.posthog.com";
