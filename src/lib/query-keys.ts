import type { ListProjectsParams } from "@/lib/api";
import type { EndpointFilters, WebhookLogFilters } from "../features/endpoints/types";

export const QUERY_KEYS = {
  users: {
    me: () => ["users", "me"] as const,
  },
  projects: {
    list: (params?: ListProjectsParams) =>
      ["projects", "list", params ?? {}] as const,
    details: (id: string) => ["projects", "details", id] as const,
  },
  endpoints: {
    project: (id: string, filters?: EndpointFilters) =>
      ["project-endpoints", { id, ...filters }] as const,
    details: (projectId: string, endpointId: string) =>
      ["endpoints", "details", projectId, endpointId] as const,
    logs: (projectId: string, endpointId: string, filters?: WebhookLogFilters) =>
      ["endpoints", "logs", projectId, endpointId, filters ?? {}] as const,
  },
} as const;
