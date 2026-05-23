import { api, toApiError } from "@/lib/api";

import type { Endpoint } from "../types";
import type { CreateEndpointFormValues } from "../validation/create-endpoint.schema";
import { toEndpoint } from "./get-project-endpoints";

export async function createEndpoint(
  projectId: string,
  payload: CreateEndpointFormValues,
): Promise<Endpoint> {
  const body = {
    name: payload.name,
    url: payload.url,
    secret: payload.secret,
    ...(payload.description?.trim()
      ? { description: payload.description.trim() }
      : {}),
    ...(payload.isActive !== undefined ? { isActive: payload.isActive } : {}),
  };

  const result = await api.projects({ id: projectId }).endpoints.post(body);

  if (result.error !== null) {
    throw toApiError(result.error, result.status);
  }

  return toEndpoint(result.data);
}
