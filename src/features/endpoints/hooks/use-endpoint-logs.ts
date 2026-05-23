import { useQuery } from "@tanstack/react-query";

import { QUERY_KEYS } from "@/src/lib/query-keys";

import { getEndpointLogs } from "../services/get-endpoint-logs";
import type { WebhookLogFilters } from "../types";

export function useEndpointLogs(
  projectId: string,
  endpointId: string,
  filters?: WebhookLogFilters,
) {
  return useQuery({
    queryKey: QUERY_KEYS.endpoints.logs(projectId, endpointId, filters),
    queryFn: () => getEndpointLogs(projectId, endpointId, filters),
    enabled: Boolean(projectId && endpointId),
  });
}
