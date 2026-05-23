import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

function StatCardSkeleton() {
  return (
    <Card size="sm" className="rounded-xl border border-border py-5">
      <CardHeader className="px-5 pb-0">
        <div className="flex items-center justify-between">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="size-8 rounded-lg" />
        </div>
      </CardHeader>
      <CardContent className="px-5 pt-4">
        <Skeleton className="mb-2 h-8 w-20" />
        <Skeleton className="h-3 w-32" />
      </CardContent>
    </Card>
  );
}

function EndpointRowSkeleton() {
  return (
    <div className="flex items-center gap-4 border-b border-border px-6 py-4 last:border-b-0">
      <Skeleton className="size-2 shrink-0 rounded-full" />
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-3 w-56 max-w-full" />
      </div>
      <Skeleton className="h-6 w-16 rounded-full" />
      <Skeleton className="h-8 w-8 rounded-md" />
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

const ProjectDetailsPage = () => {
  return (
    <div className="flex w-full flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-4">
          <Skeleton className="size-14 shrink-0 rounded-xl" />
          <div className="flex flex-col gap-2">
            <Skeleton className="h-8 w-56 max-w-full" />
            <Skeleton className="h-4 w-80 max-w-full" />
            <div className="mt-1 flex items-center gap-2">
              <Skeleton className="h-5 w-20 rounded-full" />
              <Skeleton className="h-4 w-32" />
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Skeleton className="h-9 w-28 rounded-md" />
          <Skeleton className="h-9 w-9 rounded-md" />
        </div>
      </div>

      <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <StatCardSkeleton key={index} />
        ))}
      </div>

      <div className="grid w-full grid-cols-1 gap-3 lg:grid-cols-2">
        <Card className="rounded-xl border border-border">
          <CardHeader className="border-b border-border pb-5">
            <div className="flex items-center justify-between">
              <div className="flex flex-col gap-2">
                <Skeleton className="h-5 w-28" />
                <Skeleton className="h-3 w-44" />
              </div>
              <Skeleton className="h-9 w-32 rounded-md" />
            </div>
          </CardHeader>
          <CardContent className="px-0 pt-0">
            {Array.from({ length: 4 }).map((_, index) => (
              <EndpointRowSkeleton key={index} />
            ))}
          </CardContent>
        </Card>

        <Card className="rounded-xl border border-border">
          <CardHeader className="border-b border-border pb-5">
            <div className="flex items-center justify-between">
              <div className="flex flex-col gap-2">
                <Skeleton className="h-5 w-24" />
                <Skeleton className="h-3 w-40" />
              </div>
              <Skeleton className="h-9 w-24 rounded-md" />
            </div>
          </CardHeader>
          <CardContent className="px-0 pt-0">
            {Array.from({ length: 6 }).map((_, index) => (
              <LogRowSkeleton key={index} />
            ))}
          </CardContent>
        </Card>
      </div>

      <Card className="rounded-xl border border-border">
        <CardHeader className="border-b border-border pb-5">
          <Skeleton className="h-5 w-36" />
          <Skeleton className="mt-2 h-3 w-64 max-w-full" />
        </CardHeader>
        <CardContent className="grid gap-4 pt-6 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="flex flex-col gap-2">
              <Skeleton className="h-3 w-20" />
              <Skeleton className="h-5 w-full max-w-40" />
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
};

export default ProjectDetailsPage;
