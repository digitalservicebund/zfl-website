import type { APIRequestContext } from "@playwright/test";
import { JSDOM } from "jsdom";

/**
 * Fetch a page's HTML as the server sends it and parse it with JSDOM, for
 * checks that don't need a browser. Scripts don't run, and redirects done via
 * <meta http-equiv="refresh"> are not followed.
 */
export async function getDocument(request: APIRequestContext, path: string) {
  const html = await (await request.get(path)).text();
  return new JSDOM(html).window.document;
}
