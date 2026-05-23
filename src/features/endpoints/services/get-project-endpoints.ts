import {
  api,
  toApiError,
  type ApiEndpoint,
  type ApiEndpointDetail,
} from "@/lib/api";
import type { Page } from "@/src/types";

import type { Endpoint, EndpointFilters } from "../types";

export function toEndpoint(
  endpoint: ApiEndpoint | ApiEndpointDetail,
): Endpoint {
  return {
    id: endpoint.id,
    projectId: endpoint.projectId,
    name: endpoint.name,
    description: endpoint.description,
    url: endpoint.url,
    secretPrefix: endpoint.secretPrefix,
    isActive: endpoint.isActive,
    createdAt:
      endpoint.createdAt instanceof Date
        ? endpoint.createdAt.toISOString()
        : String(endpoint.createdAt),
    updatedAt:
      endpoint.updatedAt instanceof Date
        ? endpoint.updatedAt.toISOString()
        : String(endpoint.updatedAt),
  };
}

export async function getProjectEndpoints(
  projectId: string,
  filters?: EndpointFilters,
): Promise<Page<Endpoint>> {
  const result = await api.projects({ id: projectId }).endpoints.get(
    filters ? { query: filters } : undefined,
  );

  if (result.error !== null) {
    throw toApiError(result.error, result.status);
  }

  return {
    data: result.data.data.map(toEndpoint),
    page: result.data.page,
  };
}
