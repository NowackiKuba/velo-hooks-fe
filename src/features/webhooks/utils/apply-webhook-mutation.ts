import type { QueryClient } from "@tanstack/react-query";

import type { WebhookLog, WebhookLogFilters } from "@/src/features/endpoints/types";
import type { Page } from "@/src/types";

function isWebhookLogFilters(value: unknown): value is WebhookLogFilters {
  return typeof value === "object" && value !== null;
}

function shouldPrependLog(filters: WebhookLogFilters | undefined, log: WebhookLog) {
  if ((filters?.offset ?? 0) > 0) {
    return false;
  }

  if (filters?.status && filters.status !== log.status) {
    return false;
  }

  if (filters?.provider && filters.provider !== log.provider) {
    return false;
  }

  if (
    filters?.responseStatus !== undefined &&
    filters.responseStatus !== log.responseStatus
  ) {
    return false;
  }

  return true;
}

export function applyWebhookMutationToCache(
  queryClient: QueryClient,
  log: WebhookLog,
) {
  const queries = queryClient.getQueryCache().findAll({
    queryKey: ["endpoints", "logs", log.projectId, log.endpointId],
    exact: false,
  });

  for (const query of queries) {
    const filters = isWebhookLogFilters(query.queryKey[4])
      ? query.queryKey[4]
      : undefined;

    if (!shouldPrependLog(filters, log)) {
      continue;
    }

    queryClient.setQueryData<Page<WebhookLog>>(query.queryKey, (current) => {
      if (!current) {
        return current;
      }

      if (current.data.some((item) => item.id === log.id)) {
        return current;
      }

      const limit = current.page.limit;
      const nextData = [log, ...current.data].slice(0, limit);

      return {
        data: nextData,
        page: {
          ...current.page,
          count: nextData.length,
          totalCount: current.page.totalCount + 1,
        },
      };
    });
  }
}

export function invalidateProjectWebhookLogs(
  queryClient: QueryClient,
  projectId: string,
) {
  return queryClient.invalidateQueries({
    queryKey: ["endpoints", "logs", projectId],
    exact: false,
  });
}
