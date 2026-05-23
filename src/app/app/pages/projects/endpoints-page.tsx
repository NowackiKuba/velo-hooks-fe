import { formatDistanceToNow } from "date-fns";
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Search,
  Webhook,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { useProjectEndpoints } from "@/src/features/endpoints/hooks/use-project-endpoints";
import CreateEndpointDialog from "@/src/features/endpoints/components/dialogs/create-endpoint-dialog";
import { LiveFeedStatus } from "@/src/features/webhooks/components/live-feed-status";
import type { Endpoint } from "@/src/features/endpoints/types";

const PAGE_SIZE = 10;

type StatusFilter = "all" | "active" | "inactive";

function EndpointRowSkeleton() {
  return (
    <div className="flex items-center gap-4 border-b border-border px-6 py-4 last:border-b-0">
      <Skeleton className="size-2 shrink-0 rounded-full" />
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-3 w-56 max-w-full" />
      </div>
      <Skeleton className="hidden h-6 w-20 rounded-full sm:block" />
      <Skeleton className="h-6 w-16 rounded-full" />
    </div>
  );
}

function EndpointsPageSkeleton() {
  return (
    <div className="flex w-full flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-2">
          <Skeleton className="h-8 w-40" />
          <Skeleton className="h-4 w-72 max-w-full" />
        </div>
        <Skeleton className="h-9 w-36 rounded-md" />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Skeleton className="h-10 w-full max-w-sm rounded-md" />
        <Skeleton className="h-9 w-56 rounded-md" />
      </div>

      <Card className="rounded-xl border border-border">
        <CardHeader className="border-b border-border pb-5">
          <Skeleton className="h-5 w-28" />
          <Skeleton className="mt-2 h-3 w-44" />
        </CardHeader>
        <CardContent className="px-0 pt-0">
          {Array.from({ length: 5 }).map((_, index) => (
            <EndpointRowSkeleton key={index} />
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

function EndpointRow({
  endpoint,
  projectId,
}: {
  endpoint: Endpoint;
  projectId: string;
}) {
  return (
    <Link
      to={`/app/projects/${projectId}/endpoints/${endpoint.id}`}
      className="flex items-center gap-4 border-b border-border px-6 py-4 last:border-b-0 transition-colors hover:bg-muted/40"
    >
      <span
        className={cn(
          "size-2 shrink-0 rounded-full",
          endpoint.isActive ? "bg-emerald-500" : "bg-muted-foreground/40",
        )}
        aria-hidden
      />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex min-w-0 items-center gap-2">
          <p className="truncate font-medium">{endpoint.name}</p>
          <span className="hidden font-mono text-xs text-muted-foreground sm:inline">
            {endpoint.secretPrefix}•••
          </span>
        </div>
        <p className="truncate font-mono text-xs text-muted-foreground">
          {endpoint.url}
        </p>
        {endpoint.description ? (
          <p className="truncate text-xs text-muted-foreground">
            {endpoint.description}
          </p>
        ) : null}
      </div>
      <span
        className={cn(
          "hidden shrink-0 rounded-full px-2 py-0.5 text-xs font-medium sm:inline-flex",
          endpoint.isActive
            ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
            : "bg-muted text-muted-foreground",
        )}
      >
        {endpoint.isActive ? "Active" : "Inactive"}
      </span>
      <span className="shrink-0 text-xs text-muted-foreground">
        {formatDistanceToNow(new Date(endpoint.createdAt), { addSuffix: true })}
      </span>
    </Link>
  );
}

function StatusFilterButton({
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

const EndpointsPage = () => {
  const { projectId } = useParams();
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(0);
    }, 300);
    return () => clearTimeout(timeout);
  }, [search]);

  const filters = useMemo(
    () => ({
      limit: PAGE_SIZE,
      offset: page * PAGE_SIZE,
      search: debouncedSearch || undefined,
      isActive:
        statusFilter === "all"
          ? undefined
          : statusFilter === "active"
            ? true
            : false,
      orderBy: "desc" as const,
      orderByField: "createdAt" as const,
    }),
    [debouncedSearch, page, statusFilter],
  );

  const {
    data: endpointsPage,
    isPending,
    isError,
    error,
    refetch,
    isFetching,
  } = useProjectEndpoints(projectId ?? "", filters);

  if (!projectId) {
    return (
      <div className="flex w-full flex-col gap-2">
        <h1 className="text-2xl font-bold tracking-tight">Endpoints</h1>
        <p className="text-muted-foreground">Select a project to view endpoints.</p>
      </div>
    );
  }

  if (isPending) {
    return <EndpointsPageSkeleton />;
  }

  const endpoints = endpointsPage?.data ?? [];
  const pageMeta = endpointsPage?.page;
  const totalCount = pageMeta?.totalCount ?? 0;
  const currentPage = pageMeta
    ? Math.floor(pageMeta.offset / pageMeta.limit) + 1
    : 1;
  const totalPages = pageMeta
    ? Math.max(1, Math.ceil(pageMeta.totalCount / pageMeta.limit))
    : 1;

  return (
    <div className="flex w-full flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight">Endpoints</h1>
            <LiveFeedStatus />
          </div>
          <p className="text-sm text-muted-foreground">
            Manage webhook endpoints for this project.
            {totalCount > 0 ? ` ${totalCount} total.` : ""}
          </p>
        </div>
        <Button type="button" onClick={() => setCreateDialogOpen(true)}>
          <Plus data-icon="inline-start" />
          Create endpoint
        </Button>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full max-w-sm">
          <Search className="pointer-events-none absolute top-1/2 left-0 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search endpoints..."
            className="pl-6"
            aria-label="Search endpoints"
          />
        </div>

        <div className="flex items-center rounded-md border border-border p-0.5">
          <StatusFilterButton
            active={statusFilter === "all"}
            label="All"
            onClick={() => {
              setStatusFilter("all");
              setPage(0);
            }}
          />
          <StatusFilterButton
            active={statusFilter === "active"}
            label="Active"
            onClick={() => {
              setStatusFilter("active");
              setPage(0);
            }}
          />
          <StatusFilterButton
            active={statusFilter === "inactive"}
            label="Inactive"
            onClick={() => {
              setStatusFilter("inactive");
              setPage(0);
            }}
          />
        </div>
      </div>

      {isError ? (
        <Card className="rounded-xl border border-border">
          <CardContent className="flex flex-col items-start gap-4 py-10">
            <p className="text-sm text-destructive">
              {error instanceof Error
                ? error.message
                : "Failed to load endpoints."}
            </p>
            <Button type="button" variant="outline" size="sm" onClick={() => refetch()}>
              Try again
            </Button>
          </CardContent>
        </Card>
      ) : (
        <Card className="rounded-xl border border-border">
          <CardHeader className="border-b border-border pb-5">
            <CardTitle>All endpoints</CardTitle>
            <CardDescription>
              {isFetching
                ? "Refreshing..."
                : endpoints.length === 0
                  ? "No endpoints match your filters."
                  : `Showing ${endpoints.length} of ${totalCount}.`}
            </CardDescription>
            {totalPages > 1 ? (
              <CardAction className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="icon-sm"
                  disabled={!pageMeta?.hasPrevPage || isFetching}
                  onClick={() => setPage((current) => Math.max(0, current - 1))}
                  aria-label="Previous page"
                >
                  <ChevronLeft />
                </Button>
                <span className="text-xs text-muted-foreground">
                  Page {currentPage} of {totalPages}
                </span>
                <Button
                  type="button"
                  variant="outline"
                  size="icon-sm"
                  disabled={!pageMeta?.hasNextPage || isFetching}
                  onClick={() => setPage((current) => current + 1)}
                  aria-label="Next page"
                >
                  <ChevronRight />
                </Button>
              </CardAction>
            ) : null}
          </CardHeader>

          <CardContent className="px-0 pt-0">
            {endpoints.length === 0 ? (
              <div className="flex flex-col items-center gap-3 px-6 py-16 text-center">
                <div className="flex size-12 items-center justify-center rounded-xl bg-muted">
                  <Webhook className="size-5 text-muted-foreground" />
                </div>
                <div className="flex flex-col gap-1">
                  <p className="font-medium">No endpoints yet</p>
                  <p className="max-w-sm text-sm text-muted-foreground">
                    Create an endpoint to start receiving webhooks in this
                    project.
                  </p>
                </div>
                <Button type="button" onClick={() => setCreateDialogOpen(true)}>
                  <Plus data-icon="inline-start" />
                  Create endpoint
                </Button>
              </div>
            ) : (
              endpoints.map((endpoint) => (
                <EndpointRow
                  key={endpoint.id}
                  endpoint={endpoint}
                  projectId={projectId}
                />
              ))
            )}
          </CardContent>

          {totalPages > 1 ? (
            <div className="flex items-center justify-between border-t border-border px-6 py-4">
              <p className="text-xs text-muted-foreground">
                {(pageMeta?.offset ?? 0) + 1}–
                {(pageMeta?.offset ?? 0) + endpoints.length} of {totalCount}
              </p>
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={!pageMeta?.hasPrevPage || isFetching}
                  onClick={() => setPage((current) => Math.max(0, current - 1))}
                >
                  <ChevronLeft data-icon="inline-start" />
                  Previous
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={!pageMeta?.hasNextPage || isFetching}
                  onClick={() => setPage((current) => current + 1)}
                >
                  Next
                  <ChevronRight data-icon="inline-end" />
                </Button>
              </div>
            </div>
          ) : null}
        </Card>
      )}

      {projectId ? (
        <CreateEndpointDialog
          projectId={projectId}
          open={createDialogOpen}
          setOpen={setCreateDialogOpen}
        />
      ) : null}
    </div>
  );
};

export default EndpointsPage;
