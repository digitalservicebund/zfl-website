import { allRoutes, staging } from "@/config/routes";
import { isStaging } from "@/config/stage";

/**
 * Routes that exist in the stage under test: staging-only routes are only
 * included in staging. The staging page itself is left out, as it has its own
 * tests in general.spec.ts.
 */
export const relevantRoutes = allRoutes
  .filter((route) => !route.isStagingOnly || isStaging)
  .filter((route) => route !== staging);
