import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import { parseBitrixLeadRequest } from "./lib/bitrix-api";
import { canonicalLeadPageUrl } from "./lib/bitrix";
import { postBitrixLeadViaRestWebhook } from "./lib/bitrix-rest";
import { postBitrixLeadToCrm } from "./lib/bitrix-submit-core";
import { buildSitemapXml } from "./lib/sitemap";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

// Hosting compresses every response at the edge. Never compress a body (gzip, brotli,
// CompressionStream) or set content-encoding here or in a server route: the body gets encoded
// twice and renders garbled.
async function handleBitrixLeadApi(request: Request): Promise<Response> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "invalid_body" }, { status: 400 });
  }

  const parsed = parseBitrixLeadRequest(body);
  if (!parsed) {
    return Response.json({ ok: false, error: "invalid_payload" }, { status: 400 });
  }

  const payload = {
    ...parsed.payload,
    pageUrl: canonicalLeadPageUrl(parsed.payload.pageUrl),
  };

  let result = await postBitrixLeadToCrm(
    parsed.formKey,
    payload,
    AbortSignal.timeout(15_000),
  );

  if (!result.ok) {
    const webhook = process.env.BITRIX_REST_WEBHOOK?.trim();
    if (webhook) {
      const rest = await postBitrixLeadViaRestWebhook(webhook, payload, AbortSignal.timeout(15_000));
      if (rest.ok) {
        return Response.json({ ok: true, resultId: rest.leadId });
      }
    }
  }

  if (result.ok) {
    return Response.json({ ok: true, resultId: result.resultId });
  }

  const status = result.error === "network" || result.error === "timeout" ? 502 : 400;
  return Response.json({ ok: false, error: result.error }, { status });
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const url = new URL(request.url);
      if (url.pathname === "/sitemap.xml" && request.method === "GET") {
        return new Response(buildSitemapXml(), {
          headers: { "content-type": "application/xml; charset=utf-8" },
        });
      }
      if (url.pathname === "/api/bitrix-lead" && request.method === "POST") {
        return handleBitrixLeadApi(request);
      }

      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return await normalizeCatastrophicSsrResponse(response);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
