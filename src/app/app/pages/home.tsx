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

function ActivityRowSkeleton() {
  return (
    <div className="flex items-center gap-4 border-b border-border px-6 py-4 last:border-b-0">
      <Skeleton className="size-9 shrink-0 rounded-full" />
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <Skeleton className="h-4 w-2/5" />
        <Skeleton className="h-3 w-3/5" />
      </div>
      <Skeleton className="h-3 w-16 shrink-0" />
    </div>
  );
}

const Home = () => {
  return (
    <div className="flex w-full flex-col gap-6">
      <div className="flex flex-col gap-2">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-4 w-72 max-w-full" />
      </div>

      <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <StatCardSkeleton key={index} />
        ))}
      </div>

      <div className="grid w-full grid-cols-1 gap-3 lg:grid-cols-3">
        <Card className="rounded-xl border border-border lg:col-span-2">
          <CardHeader className="border-b border-border pb-5">
            <div className="flex items-center justify-between">
              <div className="flex flex-col gap-2">
                <Skeleton className="h-5 w-36" />
                <Skeleton className="h-3 w-52" />
              </div>
              <Skeleton className="h-9 w-28 rounded-md" />
            </div>
          </CardHeader>
          <CardContent className="px-0 pt-0">
            <Skeleton className="mx-6 mt-6 h-56 w-[calc(100%-3rem)] rounded-lg" />
            <div className="mt-6 grid grid-cols-3 gap-3 px-6 pb-6">
              <Skeleton className="h-16 rounded-lg" />
              <Skeleton className="h-16 rounded-lg" />
              <Skeleton className="h-16 rounded-lg" />
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-xl border border-border">
          <CardHeader className="border-b border-border pb-5">
            <Skeleton className="h-5 w-32" />
            <Skeleton className="mt-2 h-3 w-40" />
          </CardHeader>
          <CardContent className="px-0 pt-0">
            {Array.from({ length: 5 }).map((_, index) => (
              <ActivityRowSkeleton key={index} />
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Home;
