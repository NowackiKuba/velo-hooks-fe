import type { WebhookLogStatus } from "@/src/features/endpoints/types";

export type WebhookLogWsPayload = {
  id: string;
  endpointId: string;
  projectId: string;
  provider: string;
  providerEventId?: string | null;
  responseStatus?: number | null;
  status: WebhookLogStatus;
  errorMessage?: string | null;
  latencyMs?: number | null;
  createdAt: string;
  updatedAt: string;
};

export type WebhookMutationMessage = {
  type: "WEBHOOK_MUTATION";
  log: WebhookLogWsPayload;
};

export type ProjectWebhookMessage = WebhookMutationMessage;
