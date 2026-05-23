import { api, toApiError, type Project as ApiProject } from "@/lib/api";

import type { Project } from "../types";
import type { CreateProjectFormValues } from "../validation/create-project.schema";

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

export async function createProject(
  payload: CreateProjectFormValues,
): Promise<Project> {
  const result = await api.projects.post(payload);

  if (result.error !== null) {
    throw toApiError(result.error, result.status);
  }

  return toProject(result.data);
}
