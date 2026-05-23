import { createContext, useContext, type ReactNode } from "react";

type ProjectWebhookContextValue = {
  projectId: string | null;
  connected: boolean;
};

const ProjectWebhookContext = createContext<ProjectWebhookContextValue>({
  projectId: null,
  connected: false,
});

export function ProjectWebhookProvider({
  projectId,
  connected,
  children,
}: {
  projectId: string | null;
  connected: boolean;
  children: ReactNode;
}) {
  return (
    <ProjectWebhookContext.Provider value={{ projectId, connected }}>
      {children}
    </ProjectWebhookContext.Provider>
  );
}

export function useProjectWebhookFeed() {
  return useContext(ProjectWebhookContext);
}
