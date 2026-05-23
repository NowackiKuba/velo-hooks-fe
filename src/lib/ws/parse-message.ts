import type { WebhookLog } from "@/src/features/endpoints/types";

import type { ProjectWebhookMessage, WebhookLogWsPayload } from "./types";

export function wsLogToWebhookLog(log: WebhookLogWsPayload): WebhookLog {
  return {
    id: log.id,
    endpointId: log.endpointId,
    projectId: log.projectId,
    provider: log.provider,
    providerEventId: log.providerEventId ?? undefined,
    responseStatus: log.responseStatus ?? undefined,
    status: log.status,
    errorMessage: log.errorMessage ?? undefined,
    latencyMs: log.latencyMs ?? undefined,
    createdAt: log.createdAt,
    updatedAt: log.updatedAt,
  };
}

function isWebhookLogPayload(value: unknown): value is WebhookLogWsPayload {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const log = value as Record<string, unknown>;

  return (
    typeof log.id === "string" &&
    typeof log.endpointId === "string" &&
    typeof log.projectId === "string" &&
    typeof log.provider === "string" &&
    typeof log.status === "string" &&
    typeof log.createdAt === "string" &&
    typeof log.updatedAt === "string"
  );
}

export function parseProjectWebhookMessage(
  raw: string,
): ProjectWebhookMessage | null {
  try {
    const parsed: unknown = JSON.parse(raw);

    if (
      typeof parsed !== "object" ||
      parsed === null ||
      !("type" in parsed) ||
      parsed.type !== "WEBHOOK_MUTATION" ||
      !("log" in parsed) ||
      !isWebhookLogPayload(parsed.log)
    ) {
      return null;
    }

    return parsed as ProjectWebhookMessage;
  } catch {
    return null;
  }
}
