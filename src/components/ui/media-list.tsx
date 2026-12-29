import type { ComponentProps, ReactNode } from "react";
import { cn } from "cn";

import { Button } from "@/components/ui/button";
import { Icon, type IconName } from "@/components/ui/icon";

function Status({
  state = "idle",
  className,
  ...props
}: ComponentProps<"span"> & { state?: "idle" | "busy" | "ok" | "error" }) {
  return (
    <span
      data-slot="status"
      data-state={state}
      role="status"
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 before:size-1.5 before:rounded-full before:bg-current",
        {
          idle: "text-fg-a3",
          busy: "text-accent",
          ok: "text-ok",
          error: "text-danger",
        }[state],
        className,
      )}
      {...props}
    />
  );
}

function EmptyState({
  icon,
  title,
  description,
  error,
  className,
  children,
  ...props
}: ComponentProps<"div"> & {
  icon: IconName;
  title: string;
  description?: ReactNode;
  error?: boolean;
}) {
  return (
    <div
      data-slot="empty-state"
      className={cn(
        "flex flex-col items-center gap-2.5 px-6 py-10 text-center text-fg-a3",
        className,
      )}
      {...props}
    >
      <Icon name={icon} className={cn("size-8", error ? "text-danger" : "text-fg-a4")} />
      <strong className="font-normal text-fg-a1">{title}</strong>
      {description && <span>{description}</span>}
      {children}
    </div>
  );
}

type MediaItemProps = Omit<ComponentProps<"div">, "children" | "onPlay"> & {
  title: string;
  onPlay?: () => void;
};

function QueueItem({
  title,
  meta = "--:--",
  state = "default",
  onPlay,
  onRemove,
  handleProps,
  className,
  ...props
}: MediaItemProps & {
  meta?: string;
  state?: "default" | "watched" | "current" | "dragging" | "drop-target" | "error";
  onRemove?: () => void;
  handleProps?: ComponentProps<"button">;
}) {
  const current = state === "current";
  const handle = (
    <Icon name={current ? "play" : "move"} className={cn("size-8 p-1", !current && "text-fg-a2")} />
  );

  return (
    <div
      data-slot="queue-item"
      data-state={state}
      className={cn(
        "group/queue relative flex min-h-8 items-center gap-2.5 rounded-sm pr-1",
        current
          ? "text-accent"
          : state === "watched"
            ? "text-fg-a3"
            : "text-fg-a1 hover:text-fg-2 focus-within:text-fg-2",
        state === "dragging" && "bg-bg-a2 shadow-float",
        state === "drop-target" &&
          "rounded-none before:absolute before:inset-x-0 before:top-0 before:h-0.5 before:bg-accent",
        className,
      )}
      {...props}
    >
      {handleProps ? (
        <button
          data-slot="queue-handle"
          type="button"
          aria-label={`Move ${title}`}
          {...handleProps}
          className={cn(
            "shrink-0 cursor-grab touch-none active:cursor-grabbing",
            handleProps.className,
          )}
        >
          {handle}
        </button>
      ) : (
        handle
      )}
      <button
        type="button"
        data-slot="queue-play"
        className="min-h-8 min-w-0 flex-1 truncate text-left"
        aria-current={current || undefined}
        disabled={!onPlay}
        onClick={onPlay}
        title={title}
      >
        <span className="sr-only">Play </span>
        {title}
        {state === "watched" && <span className="sr-only"> (watched)</span>}
      </button>
      <span
        className={cn(
          "shrink-0 tabular-nums",
          state === "error" ? "text-danger" : "text-fg-a3",
          onRemove &&
            "pointer-fine:group-hover/queue:opacity-0 pointer-fine:group-focus-within/queue:opacity-0",
        )}
      >
        {state === "error" && <span className="sr-only">Error: </span>}
        {meta}
      </span>
      {onRemove && (
        <Button
          size="icon-xs"
          variant="ghost"
          data-slot="queue-remove"
          className="pointer-fine:absolute pointer-fine:right-1 pointer-fine:opacity-0 group-hover/queue:opacity-100 group-focus-within/queue:opacity-100"
          aria-label={`Remove ${title}`}
          onClick={onRemove}
        >
          <Icon name="close" />
        </Button>
      )}
    </div>
  );
}

function ResultItem({
  title,
  size,
  date,
  state = "default",
  onQueue,
  onPlay,
  className,
  ...props
}: MediaItemProps & {
  size: string;
  date: string;
  state?: "default" | "loading" | "current" | "queued";
  onQueue?: () => void;
}) {
  return (
    <div
      data-slot="result-item"
      data-state={state}
      aria-current={state === "current" || undefined}
      className={cn(
        "group/result flex items-center gap-2.5 border-divider-dim py-2.5 [&+[data-slot=result-item]]:border-t",
        state === "current" || state === "loading"
          ? "text-accent"
          : "text-fg-a1 hover:text-fg-2 focus-within:text-fg-2",
        className,
      )}
      {...props}
    >
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="leading-[1.35] wrap-anywhere">
          {title}
          {state === "queued" && (
            <span className="inline-block pl-2 align-[2px] text-[10px] text-fg-a2">
              <span className="rounded-sm bg-bg-a1 px-1.5 py-px">Queued</span>
            </span>
          )}
        </div>
        <div className="flex flex-wrap gap-x-2 text-sm text-fg-a3">
          <span className="text-accent-dim">{size}</span>
          <span>{date}</span>
        </div>
      </div>
      {state === "loading" ? (
        <Status state="busy">starting</Status>
      ) : (
        <div className="flex gap-1 pointer-fine:opacity-0 group-hover/result:opacity-100 group-focus-within/result:opacity-100">
          <Button
            variant="ghost"
            size="icon"
            aria-label={`Queue ${title}`}
            disabled={!onQueue}
            onClick={onQueue}
          >
            <Icon name="queue" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label={`Play ${title}`}
            disabled={!onPlay}
            onClick={onPlay}
          >
            <Icon name="play" />
          </Button>
        </div>
      )}
    </div>
  );
}

export { EmptyState, QueueItem, ResultItem, Status };
