import { Slider } from "@base-ui/react/slider";
import { cn } from "cn";
import { useRef, useState } from "react";

import { Icon } from "@/components/ui/icon";
import { formatTime } from "@/components/ui/transport";

type SeekBarProps = {
  /** Playback position, duration and buffered end are in seconds. */
  value: number;
  duration: number;
  buffered?: number;
  onValueChange: (seconds: number) => void;
  onValueCommitted?: (seconds: number) => void;
  onPreviewChange?: (seconds: number | null) => void;
  thumbnail?: string | null;
  compact?: boolean;
  disabled?: boolean;
  className?: string;
};

function SeekBar({
  value,
  duration,
  buffered = 0,
  onValueChange,
  onValueCommitted,
  onPreviewChange,
  thumbnail,
  compact,
  disabled,
  className,
}: SeekBarProps) {
  const track = useRef<HTMLDivElement>(null);
  const [preview, setPreview] = useState<number | null>(null);
  const seekable = Number.isFinite(duration) && duration > 0;
  const showPreview = seekable && !disabled && !compact;

  function updatePreview(event: React.PointerEvent) {
    if (!showPreview || !track.current) return;
    const { left, width } = track.current.getBoundingClientRect();
    if (!width) return;
    const fraction = Math.max(0, Math.min(1, (event.clientX - left) / width));
    if (fraction === preview) return;
    setPreview(fraction);
    onPreviewChange?.(fraction * duration);
  }

  function clearPreview() {
    if (preview === null) return;
    setPreview(null);
    onPreviewChange?.(null);
  }

  return (
    <Slider.Root
      data-slot="seek-bar"
      className={cn(
        "group/seek select-none data-disabled:opacity-50",
        compact ? "w-full flex-none" : "min-w-20 flex-1",
        className,
      )}
      disabled={disabled || !seekable}
      value={seekable ? value : 0}
      max={seekable ? duration : 1}
      onValueChange={onValueChange}
      onValueCommitted={onValueCommitted}
    >
      <Slider.Control
        data-slot="seek-control"
        className={cn(
          "relative cursor-pointer touch-none rounded-md bg-bg-b2 p-0.5 has-focus-visible:outline-2 has-focus-visible:outline-offset-1 has-focus-visible:outline-accent-dim data-disabled:cursor-default",
          compact ? "h-4 before:absolute before:inset-x-0 before:-inset-y-1" : "h-7",
        )}
        onPointerEnter={updatePreview}
        onPointerMove={updatePreview}
        onPointerLeave={clearPreview}
        onPointerCancel={clearPreview}
      >
        <Slider.Track ref={track} data-slot="seek-track" className="size-full">
          {seekable && buffered > 0 && (
            <span
              data-slot="seek-buffered"
              className="absolute inset-y-0 start-0 rounded-sm bg-buffered"
              style={{ width: `${Math.min(1, buffered / duration) * 100}%` }}
            />
          )}
          <Slider.Indicator data-slot="seek-played" className="min-w-2 rounded-sm bg-accent-bg">
            <Slider.Thumb
              data-slot="seek-head"
              aria-label="Seek"
              getAriaValueText={(_, seconds) => `${formatTime(seconds)} of ${formatTime(duration)}`}
              className={cn(
                "pointer-events-none h-full w-2 rounded-sm bg-accent",
                compact &&
                  "opacity-0 group-hover/seek:opacity-100 group-hover/mini:opacity-100 data-dragging:opacity-100 has-focus-visible:opacity-100",
              )}
              style={{ insetInlineStart: "100%", translate: "-100% -50%" }}
            />
          </Slider.Indicator>
          {showPreview && preview !== null && (
            <SeekPreview
              seconds={preview * duration}
              thumbnail={thumbnail}
              className="pointer-events-none absolute bottom-full z-10 -translate-x-1/2 -translate-y-3.5"
              style={{
                // Center on short timelines; keep the thumbnail inside longer tracks.
                left: `clamp(min(50%, var(--spacing-preview) / 2), ${preview * 100}%, 100% - var(--spacing-preview) / 2)`,
              }}
            />
          )}
        </Slider.Track>
      </Slider.Control>
    </Slider.Root>
  );
}

function SeekPreview({
  seconds,
  thumbnail,
  className,
  style,
}: Pick<SeekBarProps, "thumbnail" | "className"> & {
  seconds: number;
  style?: React.CSSProperties;
}) {
  const [loaded, setLoaded] = useState<string>();
  return (
    <div
      data-slot="seek-preview"
      aria-hidden="true"
      className={cn(
        "flex w-preview max-w-dvw flex-col items-center gap-2.5 rounded-xl bg-bg-a3-t p-2.5 backdrop-blur-panel",
        className,
      )}
      style={style}
    >
      <div className="relative grid aspect-252/142 w-full place-items-center overflow-hidden rounded-sm bg-bg-a1 text-fg-a4">
        <Icon name="thumbnail" className="size-8" />
        {thumbnail && (
          <img
            src={thumbnail}
            alt=""
            onLoad={() => setLoaded(thumbnail)}
            className={cn(
              "absolute inset-0 size-full object-cover",
              loaded !== thumbnail && "invisible",
            )}
          />
        )}
      </div>
      <span className="text-time text-fg-a2 tabular-nums">{formatTime(seconds)}</span>
    </div>
  );
}

export { SeekBar, SeekPreview };
