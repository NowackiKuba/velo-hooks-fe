import { api, setAccessToken, toApiError } from "./client";
import {
  type LoginPayload,
  type LoginResponse,
  type RegisterPayload,
  type RegisterResponse,
} from "./types";

export async function register(
  payload: RegisterPayload,
): Promise<RegisterResponse> {
  const result = await api.auth.register.post(payload);

  if (result.error !== null) {
    throw toApiError(result.error, result.status);
  }

  return result.data;
}

export async function login(payload: LoginPayload): Promise<LoginResponse> {
  const result = await api.auth.login.post(payload);

  if (result.error !== null) {
    throw toApiError(result.error, result.status);
  }

  setAccessToken(result.data.accessToken);

  return result.data;
}

export function logout() {
  setAccessToken(null);
}
