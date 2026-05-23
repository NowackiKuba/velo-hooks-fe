export {
  API_BASE_URL,
  api,
  apiClient,
  clearAccessToken,
  getAccessToken,
  setAccessToken,
  toApiError,
  unwrap,
} from "./client";

export type { ApiClient, ApiV1 } from "./client";

export { login, logout, register } from "./auth";

export {
  ApiClientError,
  UnauthorizedError,
  type ApiErrorBody,
  type LoginPayload,
  type LoginResponse,
  type ListProjectsParams,
  type ListEndpointsParams,
  type PaginatedEndpoints,
  type PaginatedProjects,
  type Project,
  type ApiEndpoint,
  type ApiEndpointDetail,
  type ApiWebhookLog,
  type CreateEndpointPayload,
  type ListWebhookLogsParams,
  type PaginatedWebhookLogs,
  type RegisterPayload,
  type RegisterResponse,
  type SerializedUser,
  type User,
} from "./types";
