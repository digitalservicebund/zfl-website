import mockApiData from "@/components/survey/mockApiData.json";
import type { AstroIntegration, AstroIntegrationLogger } from "astro";
import { createReadStream, existsSync } from "node:fs";
import type { IncomingMessage, ServerResponse } from "node:http";
import { createRequire } from "node:module";
import path from "node:path";
import { gunzipSync } from "node:zlib";

const RELAY_PATH = "/ph-relay";

const posthogDist = path.dirname(
  createRequire(import.meta.url).resolve("posthog-js/dist/surveys.js"),
);

function sendJson(res: ServerResponse, body: unknown, status = 200) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(body));
}

async function readBody(req: IncomingMessage) {
  const chunks: Buffer[] = [];
  for await (const chunk of req) chunks.push(Buffer.from(chunk));
  return Buffer.concat(chunks);
}

function decodeEvents(body: Buffer): Record<string, unknown>[] {
  const isGzip = body[0] === 0x1f && body[1] === 0x8b;
  let text = (isGzip ? gunzipSync(body) : body).toString("utf8").trim();
  if (text.startsWith("data=")) text = decodeURIComponent(text.slice(5));
  if (!text.startsWith("{") && !text.startsWith("[")) {
    text = Buffer.from(text, "base64").toString("utf8");
  }
  const parsed: unknown = JSON.parse(text);
  if (Array.isArray(parsed)) return parsed;
  if (parsed && typeof parsed === "object" && "batch" in parsed) {
    return (parsed as { batch: Record<string, unknown>[] }).batch;
  }
  return [parsed as Record<string, unknown>];
}

function describeSurveyEvent(event: Record<string, unknown>) {
  const properties = (event.properties ?? {}) as Record<string, unknown>;
  const surveyProperties = Object.fromEntries(
    Object.entries(properties).filter(([key]) => key.startsWith("$survey")),
  );
  return `${String(event.event)} ${JSON.stringify(surveyProperties, null, 2)}`;
}

function createHandler(logger: AstroIntegrationLogger) {
  const warnedPaths = new Set<string>();

  return async (
    req: IncomingMessage,
    res: ServerResponse,
    next: (error?: unknown) => void,
  ) => {
    const { pathname } = new URL(req.url ?? "/", "http://localhost");

    try {
      if (/^\/array\/[^/]+\/config$/.test(pathname)) {
        return sendJson(res, { surveys: true, hasFeatureFlags: false });
      }
      if (pathname.startsWith("/flags")) {
        return sendJson(res, { flags: {}, errorsWhileComputingFlags: false });
      }
      if (pathname.startsWith("/api/surveys")) {
        return sendJson(res, mockApiData);
      }

      const script = /^\/static\/(?:[\d.]+\/)?([\w-]+\.js)$/.exec(pathname);
      if (script) {
        const file = path.join(posthogDist, script[1]);
        if (!existsSync(file)) return sendJson(res, {}, 404);
        res.setHeader("Content-Type", "text/javascript");
        createReadStream(file).pipe(res);
        return;
      }

      if (/^\/(e|i\/v0\/e|batch)\/?$/.test(pathname)) {
        for (const event of decodeEvents(await readBody(req))) {
          if (String(event.event).startsWith("survey ")) {
            logger.info(describeSurveyEvent(event));
          }
        }
        return sendJson(res, { status: 1 });
      }

      if (!warnedPaths.has(pathname)) {
        warnedPaths.add(pathname);
        logger.warn(`unmocked request: ${req.method} ${RELAY_PATH}${pathname}`);
      }
      return sendJson(res, {}, 404);
    } catch (error) {
      next(error);
    }
  };
}

export function posthogMock(): AstroIntegration {
  return {
    name: "posthog-mock",
    hooks: {
      "astro:server:setup": ({ server, logger }) => {
        server.middlewares.use(RELAY_PATH, createHandler(logger));
        logger.info(`PostHog requests to ${RELAY_PATH} are mocked`);
      },
    },
  };
}
