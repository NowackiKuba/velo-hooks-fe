import { useQueryClient } from "@tanstack/react-query";
import { type ReactNode, useEffect, useState } from "react";
import { useMatch } from "react-router-dom";

import {
  connectProjectWebhookFeed,
  wsLogToWebhookLog,
} from "@/src/lib/ws";
import {
  applyWebhookMutationToCache,
  invalidateProjectWebhookLogs,
} from "@/src/features/webhooks/utils/apply-webhook-mutation";
import { ProjectWebhookProvider } from "@/src/features/webhooks/hooks/use-project-webhook-feed";

function useActiveProjectId() {
  const match = useMatch({ path: "/app/projects/:projectId", end: false });
  return match?.params.projectId ?? null;
}

export function ProjectWebhookConnectionProvider({
  children,
}: {
  children: ReactNode;
}) {
  const queryClient = useQueryClient();
  const projectId = useActiveProjectId();
  const [socketConnected, setSocketConnected] = useState(false);
  const connected = projectId ? socketConnected : false;

  useEffect(() => {
    if (!projectId) {
      return;
    }

    const disconnect = connectProjectWebhookFeed({
      projectId,
      onConnectionChange: setSocketConnected,
      onReconnect: () => {
        void invalidateProjectWebhookLogs(queryClient, projectId);
      },
      onMessage: (message) => {
        if (message.type !== "WEBHOOK_MUTATION") {
          return;
        }

        applyWebhookMutationToCache(
          queryClient,
          wsLogToWebhookLog(message.log),
        );
      },
    });

    return disconnect;
  }, [projectId, queryClient]);

  return (
    <ProjectWebhookProvider projectId={projectId} connected={connected}>
      {children}
    </ProjectWebhookProvider>
  );
}
