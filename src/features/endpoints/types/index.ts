export type Endpoint = {
  id: string;
  projectId: string;
  name: string;
  description?: string;
  url: string;
  secretPrefix: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

export type EndpointFilters = {
  limit?: number;
  offset?: number;
  orderBy?: "asc" | "desc";
  orderByField?: "createdAt" | "updatedAt" | "name";
  search?: string;
  isActive?: boolean;
};

export type WebhookLogStatus = "SUCCESS" | "FAILED" | "RETRYING";

export type WebhookLog = {
  id: string;
  endpointId: string;
  projectId: string;
  provider: string;
  providerEventId?: string;
  responseStatus?: number;
  status: WebhookLogStatus;
  errorMessage?: string;
  latencyMs?: number;
  createdAt: string;
  updatedAt: string;
};

export type WebhookLogFilters = {
  limit?: number;
  offset?: number;
  orderBy?: "asc" | "desc";
  orderByField?:
    | "createdAt"
    | "updatedAt"
    | "latencyMs"
    | "responseStatus"
    | "status";
  provider?: string;
  responseStatus?: number;
  status?: WebhookLogStatus;
};
