import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cn } from "cn";

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

type ButtonProps = Omit<React.ComponentProps<"button">, "children">;

function PlayButton({ playing, className, ...props }: ButtonProps & { playing: boolean }) {
  return (
    <ButtonPrimitive
      data-slot="play-button"
      aria-label={playing ? "Pause" : "Play"}
      className={cn(
        "inline-grid h-7 w-13.5 shrink-0 place-items-center rounded-md text-fg-b1 disabled:opacity-50",
        playing ? "bg-fg-a3 enabled:hover:bg-fg-a2" : "bg-accent enabled:hover:bg-accent-bright",
        className,
      )}
      {...props}
    >
      <Icon name={playing ? "pause" : "play"} />
    </ButtonPrimitive>
  );
}

function SkipButton({
  direction,
  className,
  ...props
}: ButtonProps & { direction: "backward" | "forward" }) {
  return (
    <Button
      data-slot="skip-button"
      size="icon"
      aria-label={`Skip ${direction} 10 seconds`}
      className={cn("relative", className)}
      {...props}
    >
      <Icon name={`${direction}-10-sec`} />
      <b
        aria-hidden="true"
        className="absolute inset-0 grid place-items-center pt-0.75 text-[7.7px] font-medium tracking-normal"
      >
        10
      </b>
    </Button>
  );
}

function MuteButton({
  muted,
  boosted,
  className,
  ...props
}: ButtonProps & { muted: boolean; boosted?: boolean }) {
  return (
    <ButtonPrimitive
      data-slot="mute-button"
      aria-label={muted ? "Unmute" : "Mute"}
      className={cn(
        "grid shrink-0 disabled:text-fg-a4",
        boosted && !muted ? "text-accent" : "text-fg-a2",
        className,
      )}
      {...props}
    >
      <Icon name="volume" />
    </ButtonPrimitive>
  );
}

function formatTime(seconds: number, compact = false) {
  const total = Number.isFinite(seconds) ? Math.floor(Math.abs(seconds)) : 0;
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor(total / 60) % 60;
  const parts = compact && !hours ? [minutes, total % 60] : [hours, minutes, total % 60];
  return (seconds < 0 ? "-" : "") + parts.map((part) => String(part).padStart(2, "0")).join(":");
}

function TimeLabel({
  seconds,
  compact,
  onClick,
  ...props
}: Pick<ButtonProps, "onClick" | "disabled" | "aria-label"> & {
  seconds: number;
  compact?: boolean;
}) {
  const time = formatTime(seconds, compact);
  const className =
    "inline-flex h-7 shrink-0 items-center rounded-md px-2 text-time text-fg-a2 tabular-nums hover:bg-bg-b2";
  return onClick ? (
    <ButtonPrimitive data-slot="time-label" className={className} onClick={onClick} {...props}>
      {time}
    </ButtonPrimitive>
  ) : (
    <span data-slot="time-label" className={className} aria-label={props["aria-label"]}>
      {time}
    </span>
  );
}

export { PlayButton, SkipButton, MuteButton, TimeLabel, formatTime };
