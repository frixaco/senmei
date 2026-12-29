import { useState, type ComponentProps, type ReactNode } from "react";
import { cn } from "cn";
import { Icon } from "./icon";
import { SeekBar } from "./seek-bar";
import { formatTime } from "./transport";

type MiniPlayerProps = Pick<
  ComponentProps<typeof SeekBar>,
  "value" | "duration" | "onValueChange" | "onValueCommitted"
> & {
  children: ReactNode;
  title: string;
  source?: string;
  action?: ReactNode;
  playing: boolean;
  onClose: () => void;
  onExpand: () => void;
  onTogglePlay: () => void;
  onPrevious?: () => void;
  onNext?: () => void;
  className?: string;
};

const media =
  "relative aspect-video overflow-hidden bg-black [&>:is(img,video,canvas)]:size-full [&>:is(img,video,canvas)]:object-contain";

function MiniPlayer({
  children,
  title,
  source,
  action,
  playing,
  onClose,
  onExpand,
  onTogglePlay,
  onPrevious,
  onNext,
  className,
  ...seek
}: MiniPlayerProps) {
  const [showControls, setShowControls] = useState(false);
  return (
    <section
      data-slot="miniplayer"
      aria-label="Miniplayer"
      className={cn(
        "group/mini flex w-mini min-w-0 max-w-full flex-col gap-5 rounded-xl bg-bg-a3 p-2 shadow-mini",
        className,
      )}
    >
      <div className="flex flex-col gap-1">
        <div
          className={cn(
            media,
            "rounded-md after:pointer-events-none after:absolute after:inset-0 after:rounded-md after:inset-ring-2 after:inset-ring-bg-b2",
          )}
        >
          {children}
          <button
            type="button"
            aria-label="Toggle playback controls"
            aria-expanded={showControls}
            className="absolute inset-0 hidden pointer-coarse:block"
            onClick={() => setShowControls(!showControls)}
          />
          <div
            data-slot="miniplayer-overlay"
            className={cn(
              "pointer-events-none absolute inset-0 flex items-center justify-center gap-7.5 bg-black/60 text-fg-1 [&>button]:grid [&>button]:drop-shadow-control [&>button:disabled]:opacity-40",
              "[&>button]:pointer-events-auto",
              !showControls &&
                "opacity-0 group-hover/mini:opacity-100 has-focus-visible:opacity-100 pointer-coarse:[&>button]:pointer-events-none",
            )}
          >
            <button
              type="button"
              aria-label="Close"
              className="absolute start-4 top-4 text-fg-2"
              onClick={onClose}
            >
              <Icon name="close" />
            </button>
            <button
              type="button"
              aria-label="Back to player"
              className="absolute end-4 top-4 text-fg-2"
              onClick={onExpand}
            >
              <Icon name="open" />
            </button>
            <button type="button" aria-label="Previous" disabled={!onPrevious} onClick={onPrevious}>
              <Icon name="previous" className="size-11" />
            </button>
            <button type="button" aria-label={playing ? "Pause" : "Play"} onClick={onTogglePlay}>
              <Icon name={playing ? "pause" : "play"} className="size-11" />
            </button>
            <button type="button" aria-label="Next" disabled={!onNext} onClick={onNext}>
              <Icon name="next" className="size-11" />
            </button>
          </div>
        </div>
        <SeekBar compact {...seek} />
      </div>
      <div className="flex flex-col gap-3.5 px-2 py-1 text-lg text-fg-a1">
        <span className="truncate" title={title}>
          {title}
        </span>
        <div className="flex min-h-control flex-wrap items-center gap-x-5 gap-y-1">
          {source && (
            <span className="flex min-w-0 items-center gap-2">
              <Icon name="folder" />
              <span className="truncate">{source}</span>
            </span>
          )}
          <span className="flex-1 whitespace-nowrap tabular-nums">
            {formatTime(seek.value, true)} / {formatTime(seek.duration, true)}
          </span>
          {action}
        </div>
      </div>
    </section>
  );
}

function PlayerPopout({
  children,
  controls,
  className,
  ...props
}: ComponentProps<"section"> & { controls: ReactNode }) {
  return (
    <section
      data-slot="player-popout"
      className={cn(
        "w-popout max-w-full overflow-hidden rounded-lg bg-bg-b1 shadow-popout outline outline-divider",
        className,
      )}
      {...props}
    >
      <div className={media}>{children}</div>
      {controls}
    </section>
  );
}

export { MiniPlayer, PlayerPopout };
