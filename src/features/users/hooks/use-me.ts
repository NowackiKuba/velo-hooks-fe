import { QUERY_KEYS } from "@/src/lib/query-keys";
import { useQuery, type UseQueryResult } from "@tanstack/react-query";

import { getMe } from "../services/get-me";
import type { User } from "../types";

export function useMe(): UseQueryResult<User | null, Error> {
  return useQuery<User | null, Error>({
    queryKey: QUERY_KEYS.users.me(),
    queryFn: getMe,
  });
}

export type { User };
