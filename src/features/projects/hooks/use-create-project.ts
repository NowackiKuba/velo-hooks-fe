import { useMutation, useQueryClient } from "@tanstack/react-query";

import { createProject } from "../services/create-project";
import type { Project } from "../types";
import type { CreateProjectFormValues } from "../validation/create-project.schema";

export function useCreateProject() {
  const queryClient = useQueryClient();

  return useMutation<Project, Error, CreateProjectFormValues>({
    mutationFn: createProject,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["projects", "list"],
      });
    },
  });
}
