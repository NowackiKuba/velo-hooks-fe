import { useMutation, useQueryClient } from "@tanstack/react-query";

import { createEndpoint } from "../services/create-endpoint";
import type { Endpoint } from "../types";
import type { CreateEndpointFormValues } from "../validation/create-endpoint.schema";

type CreateEndpointVariables = CreateEndpointFormValues & {
  projectId: string;
};

export function useCreateEndpoint() {
  const queryClient = useQueryClient();

  return useMutation<Endpoint, Error, CreateEndpointVariables>({
    mutationFn: ({ projectId, ...payload }) =>
      createEndpoint(projectId, payload),
    onSuccess: async (_endpoint, variables) => {
      await queryClient.invalidateQueries({
        queryKey: ["project-endpoints", { id: variables.projectId }],
        exact: false,
      });
    },
  });
}
