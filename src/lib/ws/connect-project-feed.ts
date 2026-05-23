import { getProjectWebSocketUrl } from "./config";
import { parseProjectWebhookMessage } from "./parse-message";
import type { ProjectWebhookMessage } from "./types";

const DEFAULT_MAX_RETRIES = 10;
const MAX_RETRY_DELAY_MS = 30_000;

export type ConnectProjectWebhookFeedOptions = {
  projectId: string;
  onMessage: (message: ProjectWebhookMessage) => void;
  onConnectionChange?: (connected: boolean) => void;
  onReconnect?: () => void;
  maxRetries?: number;
};

export function connectProjectWebhookFeed({
  projectId,
  onMessage,
  onConnectionChange,
  onReconnect,
  maxRetries = DEFAULT_MAX_RETRIES,
}: ConnectProjectWebhookFeedOptions): () => void {
  let ws: WebSocket | null = null;
  let retries = 0;
  let retryTimeout: ReturnType<typeof setTimeout> | null = null;
  let disposed = false;

  const clearRetryTimeout = () => {
    if (retryTimeout !== null) {
      clearTimeout(retryTimeout);
      retryTimeout = null;
    }
  };

  const connect = () => {
    if (disposed) {
      return;
    }

    ws = new WebSocket(getProjectWebSocketUrl(projectId));

    ws.onopen = () => {
      if (disposed) {
        ws?.close();
        return;
      }

      if (retries > 0) {
        onReconnect?.();
      }

      retries = 0;
      onConnectionChange?.(true);
    };

    ws.onmessage = (event) => {
      if (typeof event.data !== "string") {
        return;
      }

      const message = parseProjectWebhookMessage(event.data);

      if (message !== null) {
        onMessage(message);
      }
    };

    ws.onerror = () => {
      onConnectionChange?.(false);
    };

    ws.onclose = () => {
      onConnectionChange?.(false);

      if (disposed || retries >= maxRetries) {
        return;
      }

      const delay = Math.min(1000 * 2 ** retries, MAX_RETRY_DELAY_MS);
      retries += 1;

      retryTimeout = setTimeout(connect, delay);
    };
  };

  connect();

  return () => {
    disposed = true;
    clearRetryTimeout();
    ws?.close();
    ws = null;
    onConnectionChange?.(false);
  };
}
