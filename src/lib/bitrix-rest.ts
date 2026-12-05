import type { LeadPayload } from "@/lib/bitrix";

function leadComments(payload: LeadPayload): string {
  return [
    "Источник: cod95.com",
    payload.serviceLabel ? `Услуга: ${payload.serviceLabel}` : "",
    payload.comment ? `Комментарий: ${payload.comment}` : "",
    `Страница: ${payload.pageUrl}`,
    payload.locale ? `Язык: ${payload.locale}` : "",
    payload.utm ? `UTM: ${payload.utm}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

/** Создание лида через входящий вебхук Bitrix24 (только на сервере, секрет в env). */
export async function postBitrixLeadViaRestWebhook(
  webhookBase: string,
  payload: LeadPayload,
  signal?: AbortSignal,
): Promise<{ ok: true; leadId: number } | { ok: false; error: string }> {
  const base = webhookBase.replace(/\/+$/, "");
  const url = `${base}/crm.lead.add.json`;

  const timeout = signal ?? AbortSignal.timeout(15_000);

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fields: {
          TITLE: payload.serviceLabel
            ? `Заявка cod95.com — ${payload.serviceLabel}`
            : "Заявка cod95.com",
          NAME: payload.name,
          PHONE: [{ VALUE: payload.phone, VALUE_TYPE: "WORK" }],
          COMMENTS: leadComments(payload),
          SOURCE_DESCRIPTION: "cod95.com",
        },
      }),
      signal: timeout,
    });

    const json = (await res.json().catch(() => null)) as {
      result?: number;
      error?: string;
      error_description?: string;
    } | null;

    if (res.ok && typeof json?.result === "number" && json.result > 0) {
      return { ok: true, leadId: json.result };
    }

    return {
      ok: false,
      error: json?.error ?? json?.error_description ?? "submit_rejected",
    };
  } catch (err) {
    if (err instanceof Error && err.name === "AbortError") {
      return { ok: false, error: "timeout" };
    }
    return { ok: false, error: "network" };
  }
}