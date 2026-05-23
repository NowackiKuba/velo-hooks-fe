import type { ListProjectsParams } from "@/lib/api";
import { QUERY_KEYS } from "@/src/lib/query-keys";
import { useQuery, type UseQueryResult } from "@tanstack/react-query";

import { getUserProjects } from "../services/get-user-projects";
import type { PaginatedProjects } from "../types";

export function useUserProjects(
  params?: ListProjectsParams,
): UseQueryResult<PaginatedProjects, Error> {
  return useQuery<PaginatedProjects, Error>({
    queryKey: QUERY_KEYS.projects.list(params),
    queryFn: () => getUserProjects(params),
  });
}

export type { PaginatedProjects, Project } from "../types";
