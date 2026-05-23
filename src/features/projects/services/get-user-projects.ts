import {
  api,
  toApiError,
  type ListProjectsParams,
  type Project as ApiProject,
} from "@/lib/api";

import type { PaginatedProjects, Project } from "../types";

function toProject(project: ApiProject): Project {
  return {
    id: project.id,
    name: project.name,
    color: project.color,
    createdAt:
      project.createdAt instanceof Date
        ? project.createdAt.toISOString()
        : String(project.createdAt),
    updatedAt:
      project.updatedAt instanceof Date
        ? project.updatedAt.toISOString()
        : String(project.updatedAt),
  };
}

export async function getUserProjects(
  params?: ListProjectsParams,
): Promise<PaginatedProjects> {
  const result = await api.projects.get(
    params ? { query: params } : undefined,
  );

  if (result.error !== null) {
    throw toApiError(result.error, result.status);
  }

  return {
    data: result.data.data.map(toProject),
    page: result.data.page,
  };
}
