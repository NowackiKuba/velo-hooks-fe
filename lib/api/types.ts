import type { Treaty } from "@elysiajs/eden";

import type { ApiV1 } from "./contract";

type Client = Treaty.Create<ApiV1>;

export type User = Treaty.Data<Client["users"]["me"]["get"]>;

export type RegisterPayload = Parameters<
  Client["auth"]["register"]["post"]
>[0];
export type RegisterResponse = Treaty.Data<
  Client["auth"]["register"]["post"]
>;

export type LoginPayload = Parameters<Client["auth"]["login"]["post"]>[0];
export type LoginResponse = Treaty.Data<Client["auth"]["login"]["post"]>;

export type Project = Treaty.Data<Client["projects"]["get"]>["data"][number];
export type PaginatedProjects = Treaty.Data<Client["projects"]["get"]>;
export type ListProjectsParams = NonNullable<
  Parameters<Client["projects"]["get"]>[0]
>["query"];

type ProjectClient = ReturnType<Client["projects"]>;

export type ApiEndpoint = Treaty.Data<
  ProjectClient["endpoints"]["get"]
>["data"][number];
export type PaginatedEndpoints = Treaty.Data<
  ProjectClient["endpoints"]["get"]
>;
export type ListEndpointsParams = NonNullable<
  Parameters<ProjectClient["endpoints"]["get"]>[0]
>["query"];

export type CreateEndpointPayload = Parameters<
  ProjectClient["endpoints"]["post"]
>[0];

type EndpointScopedClient = ReturnType<ProjectClient["endpoints"]>;

export type ApiEndpointDetail = Treaty.Data<EndpointScopedClient["get"]>;
export type ApiWebhookLog = Treaty.Data<
  EndpointScopedClient["logs"]["get"]
>["data"][number];
export type PaginatedWebhookLogs = Treaty.Data<
  EndpointScopedClient["logs"]["get"]
>;
export type ListWebhookLogsParams = NonNullable<
  Parameters<EndpointScopedClient["logs"]["get"]>[0]
>["query"];

export type ApiErrorBody = {
  success?: false;
  code?: string;
  message: string;
  errorId?: string;
};

export class ApiClientError extends Error {
  readonly status: number;
  readonly code?: string;
  readonly errorId?: string;

  constructor(message: string, status: number, code?: string, errorId?: string) {
    super(message);
    this.name = "ApiClientError";
    this.status = status;
    this.code = code;
    this.errorId = errorId;
  }
}

export class UnauthorizedError extends ApiClientError {
  constructor(message = "Unauthorized") {
    super(message, 401);
    this.name = "UnauthorizedError";
  }
}

/** Serialized user shape returned by feature services (ISO date strings). */
export type SerializedUser = Omit<User, "createdAt" | "updatedAt"> & {
  createdAt: string;
  updatedAt: string;
};
