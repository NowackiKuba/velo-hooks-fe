import { useQuery } from "@tanstack/react-query";

import { QUERY_KEYS } from "@/src/lib/query-keys";

import { getEndpointById } from "../services/get-endpoint-by-id";

export function useEndpoint(projectId: string, endpointId: string) {
  return useQuery({
    queryKey: QUERY_KEYS.endpoints.details(projectId, endpointId),
    queryFn: () => getEndpointById(projectId, endpointId),
    enabled: Boolean(projectId && endpointId),
  });
}
