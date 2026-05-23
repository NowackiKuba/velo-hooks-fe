import { format, formatDistanceToNow } from "date-fns";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ScrollText,
  Webhook,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { useEndpoint } from "@/src/features/endpoints/hooks/use-endpoint";
import { useEndpointLogs } from "@/src/features/endpoints/hooks/use-endpoint-logs";
import { LiveFeedStatus } from "@/src/features/webhooks/components/live-feed-status";
import type {
  Endpoint,
  WebhookLog,
  WebhookLogStatus,
} from "@/src/features/endpoints/types";

const LOGS_PAGE_SIZE = 10;

type LogStatusFilter = "all" | WebhookLogStatus;

function DetailItem({
  label,
  value,
  mono = false,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1">
      <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
        {label}
      </p>
      <p className={cn("text-sm break-all", mono && "font-mono")}>{value}</p>
    </div>
  );
}

function LogRowSkeleton() {
  return (
    <div className="grid grid-cols-[auto_1fr_auto_auto] items-center gap-4 border-b border-border px-6 py-4 last:border-b-0">
      <Skeleton className="size-2 rounded-full" />
      <div className="flex min-w-0 flex-col gap-2">
        <Skeleton className="h-4 w-48" />
        <Skeleton className="h-3 w-full max-w-sm" />
      </div>
      <Skeleton className="h-6 w-14 rounded-full" />
      <Skeleton className="h-3 w-20" />
    </div>
  );
}

function EndpointDetailsPageSkeleton() {
  return (
    <div className="flex w-full flex-col gap-6">
      <Skeleton className="h-9 w-40 rounded-md" />
      <div className="flex flex-col gap-4">
        <Skeleton className="h-8 w-64 max-w-full" />
        <Skeleton className="h-4 w-96 max-w-full" />
      </div>
      <Card className="rounded-xl border border-border">
        <CardHeader className="border-b border-border pb-5">
          <Skeleton className="h-5 w-32" />
        </CardHeader>
        <CardContent className="grid gap-4 pt-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="flex flex-col gap-2">
              <Skeleton className="h-3 w-20" />
              <Skeleton className="h-5 w-full max-w-48" />
            </div>
          ))}
        </CardContent>
      </Card>
      <Card className="rounded-xl border border-border">
        <CardHeader className="border-b border-border pb-5">
          <Skeleton className="h-5 w-24" />
          <Skeleton className="mt-2 h-3 w-40" />
        </CardHeader>
        <CardContent className="px-0 pt-0">
          {Array.from({ length: 6 }).map((_, index) => (
            <LogRowSkeleton key={index} />
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

function StatusBadge({
  label,
  tone,
}: {
  label: string;
  tone: "success" | "danger" | "warning" | "neutral";
}) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 rounded-full px-2 py-0.5 text-xs font-medium",
        tone === "success" &&
          "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
        tone === "danger" && "bg-destructive/10 text-destructive",
        tone === "warning" && "bg-amber-500/10 text-amber-700 dark:text-amber-400",
        tone === "neutral" && "bg-muted text-muted-foreground",
      )}
    >
      {label}
    </span>
  );
}

function getLogStatusTone(status: WebhookLogStatus) {
  switch (status) {
    case "SUCCESS":
      return "success" as const;
    case "FAILED":
      return "danger" as const;
    case "RETRYING":
      return "warning" as const;
  }
}

function LogRow({ log }: { log: WebhookLog }) {
  return (
    <div className="grid grid-cols-[auto_1fr_auto_auto] items-center gap-4 border-b border-border px-6 py-4 last:border-b-0">
      <span
        className={cn(
          "size-2 rounded-full",
          log.status === "SUCCESS" && "bg-emerald-500",
          log.status === "FAILED" && "bg-destructive",
          log.status === "RETRYING" && "bg-amber-500",
        )}
        aria-hidden
      />
      <div className="flex min-w-0 flex-col gap-1">
        <div className="flex min-w-0 items-center gap-2">
          <p className="truncate font-medium">{log.provider}</p>
          {log.providerEventId ? (
            <span className="truncate font-mono text-xs text-muted-foreground">
              {log.providerEventId}
            </span>
          ) : null}
        </div>
        {log.errorMessage ? (
          <p className="truncate text-xs text-destructive">{log.errorMessage}</p>
        ) : (
          <p className="text-xs text-muted-foreground">
            {log.responseStatus
              ? `Response ${log.responseStatus}`
              : "No response yet"}
          </p>
        )}
      </div>
      <StatusBadge label={log.status} tone={getLogStatusTone(log.status)} />
      <div className="flex shrink-0 flex-col items-end gap-0.5 text-xs text-muted-foreground">
        <span>
          {formatDistanceToNow(new Date(log.createdAt), { addSuffix: true })}
        </span>
        {log.latencyMs !== undefined ? <span>{log.latencyMs}ms</span> : null}
      </div>
    </div>
  );
}

function EndpointDetailsCard({ endpoint }: { endpoint: Endpoint }) {
  return (
    <Card className="rounded-xl border border-border">
      <CardHeader className="border-b border-border pb-5">
        <CardTitle>Endpoint details</CardTitle>
        <CardDescription>
          Configuration and metadata for this webhook destination.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4 pt-6 sm:grid-cols-2 lg:grid-cols-3">
        <DetailItem label="Destination URL" value={endpoint.url} mono />
        <DetailItem
          label="Signing secret"
          value={`${endpoint.secretPrefix}•••`}
          mono
        />
        <DetailItem
          label="Status"
          value={endpoint.isActive ? "Active" : "Inactive"}
        />
        <DetailItem
          label="Created"
          value={format(new Date(endpoint.createdAt), "PPpp")}
        />
        <DetailItem
          label="Updated"
          value={format(new Date(endpoint.updatedAt), "PPpp")}
        />
        <DetailItem label="Endpoint ID" value={endpoint.id} mono />
      </CardContent>
    </Card>
  );
}

function LogStatusFilterButton({
  active,
  label,
  onClick,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <Button
      type="button"
      variant={active ? "secondary" : "ghost"}
      size="sm"
      aria-pressed={active}
      onClick={onClick}
    >
      {label}
    </Button>
  );
}

const EndpointDetailsPage = () => {
  const { projectId, endpointId } = useParams();
  const [logStatusFilter, setLogStatusFilter] = useState<LogStatusFilter>("all");
  const [logsPage, setLogsPage] = useState(0);

  const logFilters = useMemo(
    () => ({
      limit: LOGS_PAGE_SIZE,
      offset: logsPage * LOGS_PAGE_SIZE,
      orderBy: "desc" as const,
      orderByField: "createdAt" as const,
      status: logStatusFilter === "all" ? undefined : logStatusFilter,
    }),
    [logStatusFilter, logsPage],
  );

  const {
    data: endpoint,
    isPending: isEndpointPending,
    isError: isEndpointError,
    error: endpointError,
    refetch: refetchEndpoint,
  } = useEndpoint(projectId ?? "", endpointId ?? "");

  const {
    data: logsPageData,
    isPending: isLogsPending,
    isError: isLogsError,
    error: logsError,
    refetch: refetchLogs,
    isFetching: isLogsFetching,
  } = useEndpointLogs(projectId ?? "", endpointId ?? "", logFilters);

  if (!projectId || !endpointId) {
    return (
      <div className="flex w-full flex-col gap-2">
        <h1 className="text-2xl font-bold tracking-tight">Endpoint</h1>
        <p className="text-muted-foreground">
          Missing project or endpoint in the URL.
        </p>
      </div>
    );
  }

  if (isEndpointPending) {
    return <EndpointDetailsPageSkeleton />;
  }

  if (isEndpointError || !endpoint) {
    return (
      <div className="flex w-full flex-col gap-6">
        <Button variant="ghost" size="sm" className="w-fit" asChild>
          <Link to={`/app/projects/${projectId}/endpoints`}>
            <ArrowLeft data-icon="inline-start" />
            Back to endpoints
          </Link>
        </Button>
        <Card className="rounded-xl border border-border">
          <CardContent className="flex flex-col items-start gap-4 py-10">
            <p className="text-sm text-destructive">
              {endpointError instanceof Error
                ? endpointError.message
                : "Failed to load endpoint."}
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => refetchEndpoint()}
            >
              Try again
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const logs = logsPageData?.data ?? [];
  const logsMeta = logsPageData?.page;
  const logsTotalCount = logsMeta?.totalCount ?? 0;
  const logsCurrentPage = logsMeta
    ? Math.floor(logsMeta.offset / logsMeta.limit) + 1
    : 1;
  const logsTotalPages = logsMeta
    ? Math.max(1, Math.ceil(logsMeta.totalCount / logsMeta.limit))
    : 1;

  return (
    <div className="flex w-full flex-col gap-6">
      <Button variant="ghost" size="sm" className="w-fit" asChild>
        <Link to={`/app/projects/${projectId}/endpoints`}>
          <ArrowLeft data-icon="inline-start" />
          Back to endpoints
        </Link>
      </Button>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-4">
          <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-muted">
            <Webhook className="size-6 text-muted-foreground" />
          </div>
          <div className="flex min-w-0 flex-col gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight">
                {endpoint.name}
              </h1>
              <StatusBadge
                label={endpoint.isActive ? "Active" : "Inactive"}
                tone={endpoint.isActive ? "success" : "neutral"}
              />
            </div>
            {endpoint.description ? (
              <p className="max-w-2xl text-sm text-muted-foreground">
                {endpoint.description}
              </p>
            ) : (
              <p className="font-mono text-sm text-muted-foreground break-all">
                {endpoint.url}
              </p>
            )}
          </div>
        </div>
      </div>

      <EndpointDetailsCard endpoint={endpoint} />

      <Card className="rounded-xl border border-border">
        <CardHeader className="border-b border-border pb-5">
          <CardTitle className="flex flex-wrap items-center gap-2">
            Delivery logs
            <LiveFeedStatus />
          </CardTitle>
          <CardDescription>
            {isLogsFetching
              ? "Refreshing..."
              : logsTotalCount > 0
                ? `${logsTotalCount} deliveries recorded for this endpoint.`
                : "Webhook deliveries will appear here once events are received."}
          </CardDescription>
          <CardAction className="flex flex-col items-end gap-2 sm:flex-row">
            <div className="flex items-center rounded-md border border-border p-0.5">
              <LogStatusFilterButton
                active={logStatusFilter === "all"}
                label="All"
                onClick={() => {
                  setLogStatusFilter("all");
                  setLogsPage(0);
                }}
              />
              <LogStatusFilterButton
                active={logStatusFilter === "SUCCESS"}
                label="Success"
                onClick={() => {
                  setLogStatusFilter("SUCCESS");
                  setLogsPage(0);
                }}
              />
              <LogStatusFilterButton
                active={logStatusFilter === "FAILED"}
                label="Failed"
                onClick={() => {
                  setLogStatusFilter("FAILED");
                  setLogsPage(0);
                }}
              />
              <LogStatusFilterButton
                active={logStatusFilter === "RETRYING"}
                label="Retrying"
                onClick={() => {
                  setLogStatusFilter("RETRYING");
                  setLogsPage(0);
                }}
              />
            </div>
            {logsTotalPages > 1 ? (
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="icon-sm"
                  disabled={!logsMeta?.hasPrevPage || isLogsFetching}
                  onClick={() => setLogsPage((current) => Math.max(0, current - 1))}
                  aria-label="Previous logs page"
                >
                  <ChevronLeft />
                </Button>
                <span className="text-xs text-muted-foreground">
                  Page {logsCurrentPage} of {logsTotalPages}
                </span>
                <Button
                  type="button"
                  variant="outline"
                  size="icon-sm"
                  disabled={!logsMeta?.hasNextPage || isLogsFetching}
                  onClick={() => setLogsPage((current) => current + 1)}
                  aria-label="Next logs page"
                >
                  <ChevronRight />
                </Button>
              </div>
            ) : null}
          </CardAction>
        </CardHeader>

        <CardContent className="px-0 pt-0">
          {isLogsPending ? (
            Array.from({ length: 6 }).map((_, index) => (
              <LogRowSkeleton key={index} />
            ))
          ) : isLogsError ? (
            <div className="flex flex-col items-start gap-4 px-6 py-10">
              <p className="text-sm text-destructive">
                {logsError instanceof Error
                  ? logsError.message
                  : "Failed to load logs."}
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => refetchLogs()}
              >
                Try again
              </Button>
            </div>
          ) : logs.length === 0 ? (
            <div className="flex flex-col items-center gap-3 px-6 py-16 text-center">
              <div className="flex size-12 items-center justify-center rounded-xl bg-muted">
                <ScrollText className="size-5 text-muted-foreground" />
              </div>
              <div className="flex flex-col gap-1">
                <p className="font-medium">No logs yet</p>
                <p className="max-w-sm text-sm text-muted-foreground">
                  {logStatusFilter === "all"
                    ? "Deliveries to this endpoint will show up here."
                    : "No logs match the selected status filter."}
                </p>
              </div>
            </div>
          ) : (
            logs.map((log) => <LogRow key={log.id} log={log} />)
          )}
        </CardContent>

        {logsTotalPages > 1 && !isLogsPending && !isLogsError ? (
          <div className="flex items-center justify-between border-t border-border px-6 py-4">
            <p className="text-xs text-muted-foreground">
              {(logsMeta?.offset ?? 0) + 1}–
              {(logsMeta?.offset ?? 0) + logs.length} of {logsTotalCount}
            </p>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={!logsMeta?.hasPrevPage || isLogsFetching}
                onClick={() => setLogsPage((current) => Math.max(0, current - 1))}
              >
                <ChevronLeft data-icon="inline-start" />
                Previous
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={!logsMeta?.hasNextPage || isLogsFetching}
                onClick={() => setLogsPage((current) => current + 1)}
              >
                Next
                <ChevronRight data-icon="inline-end" />
              </Button>
            </div>
          </div>
        ) : null}
      </Card>
    </div>
  );
};

export default EndpointDetailsPage;
