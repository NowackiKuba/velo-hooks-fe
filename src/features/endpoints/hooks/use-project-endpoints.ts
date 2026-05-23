import { useQuery } from "@tanstack/react-query";
import type { EndpointFilters } from "../types";
import { QUERY_KEYS } from "@/src/lib/query-keys";
import { getProjectEndpoints } from "../services/get-project-endpoints";
export const useProjectEndpoints = (id: string, filters?: EndpointFilters) => {
  return useQuery({
    queryKey: QUERY_KEYS.endpoints.project(id, filters),
    queryFn: () => getProjectEndpoints(id, filters),
    enabled: !!id,
  });
};
