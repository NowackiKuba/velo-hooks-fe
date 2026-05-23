export function getProjectWebSocketUrl(projectId: string): string {
  const explicitBase = import.meta.env.VITE_WS_BASE_URL as string | undefined;

  if (explicitBase) {
    return `${explicitBase.replace(/\/$/, "")}/ws/projects/${projectId}`;
  }

  const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";

  return `${protocol}//${window.location.host}/ws/projects/${projectId}`;
}
