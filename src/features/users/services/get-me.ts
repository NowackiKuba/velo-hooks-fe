import { api, toApiError, type User as ApiUser } from "@/lib/api";

import type { User } from "../types";

function toUser(user: ApiUser): User {
  return {
    id: user.id,
    username: user.username,
    email: user.email,
    createdAt:
      user.createdAt instanceof Date
        ? user.createdAt.toISOString()
        : String(user.createdAt),
    updatedAt:
      user.updatedAt instanceof Date
        ? user.updatedAt.toISOString()
        : String(user.updatedAt),
  };
}

export async function getMe(): Promise<User | null> {
  const result = await api.users.me.get();

  if (result.error !== null) {
    if (result.status === 401) {
      return null;
    }

    throw toApiError(result.error, result.status);
  }

  return toUser(result.data);
}
