import { api, toApiError } from "@/lib/api";

import type { Endpoint } from "../types";
import { toEndpoint } from "./get-project-endpoints";

export async function getEndpointById(
  projectId: string,
  endpointId: string,
): Promise<Endpoint> {
  const result = await api
    .projects({ id: projectId })
    .endpoints({ endpointId })
    .get();

  if (result.error !== null) {
    throw toApiError(result.error, result.status);
  }

  return toEndpoint(result.data);
}
