import type { ComponentProps, ReactNode } from "react";
import { cn } from "cn";

function Logo({ children, className, ...props }: ComponentProps<"span">) {
  return (
    <span
      data-slot="logo"
      aria-label="Senmei"
      className={cn("inline-flex items-center gap-2 font-medium text-fg-2", className)}
      {...props}
    >
      <span className="grid size-5.5 place-items-center rounded-[--spacing(1.25)] bg-accent text-[0.8125rem] font-bold text-fg-b1">
        閃
      </span>
      {children}
    </span>
  );
}

function TitleBar({
  title,
  children,
  actions,
  className,
  ...props
}: ComponentProps<"header"> & { actions?: ReactNode }) {
  return (
    <header
      data-slot="title-bar"
      className={cn(
        "@container/title grid min-h-10 shrink-0 grid-cols-[minmax(max-content,1fr)_minmax(0,auto)_minmax(max-content,1fr)] items-center gap-1.75 bg-bg-a3 px-1.5 text-fg-a2",
        className,
      )}
      {...props}
    >
      <div className="flex items-center gap-1.75">
        <Logo className="px-1" />
        {children}
      </div>
      <span className="max-w-[50cqw] truncate text-center" title={title}>
        {title}
      </span>
      <div className="flex items-center justify-end gap-1.75">{actions}</div>
    </header>
  );
}

function SourceLabel({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      data-slot="source-label"
      className={cn(
        "inline-flex items-center gap-1.5 border-s border-divider ps-2.75 pe-1 @max-sm/title:hidden [&>svg]:size-5",
        className,
      )}
      {...props}
    />
  );
}

function ControlBar({
  transport,
  timeline,
  children,
  compact,
  floating,
  className,
  ...props
}: ComponentProps<"div"> & {
  transport: ReactNode;
  timeline: ReactNode;
  compact?: boolean;
  floating?: boolean;
}) {
  return (
    <div
      data-slot="control-bar"
      role="group"
      aria-label="Playback controls"
      className={cn(
        "@container/controls flex shrink-0 flex-wrap items-center justify-between gap-y-2 border-t border-divider-dim py-1.5",
        compact ? "min-h-11 gap-x-2 px-2" : "min-h-13.5 gap-x-5 px-5",
        floating ? "bg-bg-a3-t backdrop-blur-panel" : "bg-bg-a3",
        className,
      )}
      {...props}
    >
      <div className="flex items-center gap-2">{transport}</div>
      <div
        className={cn(
          "flex min-w-0 flex-1 items-center gap-2",
          !compact && "@max-4xl/controls:order-first @max-4xl/controls:basis-full",
        )}
      >
        {timeline}
      </div>
      {children}
    </div>
  );
}

function ControlGroup({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="control-group"
      className={cn("flex items-center gap-3", className)}
      {...props}
    />
  );
}

export { ControlBar, ControlGroup, Logo, SourceLabel, TitleBar };
