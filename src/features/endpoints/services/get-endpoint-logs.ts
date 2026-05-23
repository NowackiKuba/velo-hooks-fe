import { api, toApiError, type ApiWebhookLog } from "@/lib/api";
import type { Page } from "@/src/types";

import type { WebhookLog, WebhookLogFilters } from "../types";

export function toWebhookLog(log: ApiWebhookLog): WebhookLog {
  return {
    id: log.id,
    endpointId: log.endpointId,
    projectId: log.projectId,
    provider: log.provider,
    providerEventId: log.providerEventId,
    responseStatus: log.responseStatus,
    status: log.status,
    errorMessage: log.errorMessage,
    latencyMs: log.latencyMs,
    createdAt:
      log.createdAt instanceof Date
        ? log.createdAt.toISOString()
        : String(log.createdAt),
    updatedAt:
      log.updatedAt instanceof Date
        ? log.updatedAt.toISOString()
        : String(log.updatedAt),
  };
}

export async function getEndpointLogs(
  projectId: string,
  endpointId: string,
  filters?: WebhookLogFilters,
): Promise<Page<WebhookLog>> {
  const result = await api
    .projects({ id: projectId })
    .endpoints({ endpointId })
    .logs.get(filters ? { query: filters } : undefined);

  if (result.error !== null) {
    throw toApiError(result.error, result.status);
  }

  return {
    data: result.data.data.map(toWebhookLog),
    page: result.data.page,
  };
}
