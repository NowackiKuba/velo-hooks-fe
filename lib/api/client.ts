import { treaty, type Treaty } from "@elysiajs/eden";

import type { ApiV1 } from "./contract";
import {
  ApiClientError,
  UnauthorizedError,
  type ApiErrorBody,
} from "./types";

export type { ApiV1 } from "./contract";
export type ApiClient = Treaty.Create<ApiV1>;

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3000/api/v1";

let accessToken: string | null = null;

export function setAccessToken(token: string | null) {
  accessToken = token;
}

export function getAccessToken() {
  return accessToken;
}

export function clearAccessToken() {
  accessToken = null;
}

type EdenResponse<T> =
  | {
      data: T;
      error: null;
      status: number;
    }
  | {
      data: null;
      error: unknown;
      status: number;
    };

function isApiErrorBody(value: unknown): value is ApiErrorBody {
  return (
    typeof value === "object" &&
    value !== null &&
    "message" in value &&
    typeof value.message === "string"
  );
}

function readErrorBody(error: unknown): ApiErrorBody | null {
  if (isApiErrorBody(error)) {
    return error;
  }

  if (
    typeof error === "object" &&
    error !== null &&
    "value" in error &&
    isApiErrorBody(error.value)
  ) {
    return error.value;
  }

  return null;
}

export function toApiError(error: unknown, status: number): ApiClientError {
  if (status === 401) {
    clearAccessToken();
    const body = readErrorBody(error);
    return new UnauthorizedError(body?.message ?? "Unauthorized");
  }

  const body = readErrorBody(error);

  if (body) {
    return new ApiClientError(body.message, status, body.code, body.errorId);
  }

  return new ApiClientError("Request failed", status);
}

export async function unwrap<T>(
  promise: Promise<EdenResponse<T>>,
): Promise<T> {
  const result = await promise;

  if (result.error !== null) {
    throw toApiError(result.error, result.status);
  }

  if (result.data === null) {
    throw new ApiClientError("Empty response", result.status);
  }

  return result.data;
}

function createApiClient(): ApiClient {
  return treaty<ApiV1>(API_BASE_URL, {
    fetch: {
      credentials: "include",
    },
    onRequest(_path, options) {
      const headers = new Headers(options.headers);

      if (!headers.has("Content-Type")) {
        headers.set("Content-Type", "application/json");
      }

      const token = getAccessToken();

      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }

      return {
        ...options,
        headers,
      };
    },
  });
}

export const api: ApiClient = createApiClient();

/** @deprecated Use `api` Eden treaty client instead. */
export const apiClient: ApiClient = api;
