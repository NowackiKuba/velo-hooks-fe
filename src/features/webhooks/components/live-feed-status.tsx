import { cn } from "@/lib/utils";

import { useProjectWebhookFeed } from "../hooks/use-project-webhook-feed";

export function LiveFeedStatus({ className }: { className?: string }) {
  const { connected, projectId } = useProjectWebhookFeed();

  if (!projectId) {
    return null;
  }

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium",
        connected
          ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
          : "bg-muted text-muted-foreground",
        className,
      )}
    >
      <span
        className={cn(
          "size-1.5 rounded-full",
          connected ? "bg-emerald-500" : "bg-muted-foreground/60",
        )}
        aria-hidden
      />
      {connected ? "Live" : "Offline"}
    </span>
  );
}
