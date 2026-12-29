import { cn } from "cn";

import { SliderScale } from "@/components/ui/slider";
import { MuteButton } from "@/components/ui/transport";
import fillMask from "./volume-fill.svg";
import trackMask from "./volume-track.svg";

// Unity gain sits at 71.6% of the track. Keep the gradient fixed as the level changes.
const unityPosition = 71.6;

function volumeToPosition(volume: number) {
  return volume <= 100
    ? unityPosition * (Math.max(0, volume) / 100)
    : unityPosition + (100 - unityPosition) * Math.min(1, (volume - 100) / 100);
}

function positionToVolume(position: number) {
  const volume =
    position <= unityPosition
      ? 100 * (position / unityPosition)
      : 100 + 100 * ((position - unityPosition) / (100 - unityPosition));
  return Math.round(Math.max(0, Math.min(200, volume)));
}

type VolumeSliderProps = {
  value: number;
  onValueChange: (volume: number) => void;
  size?: "compact" | "large";
  disabled?: boolean;
  className?: string;
};

function VolumeSlider({
  value,
  onValueChange,
  size = "compact",
  disabled,
  className,
}: VolumeSliderProps) {
  const position = volumeToPosition(value);
  const large = size === "large";

  // The range input keeps real 0–200 keyboard and screen reader steps. Only pointer
  // coordinates need the inverse of the wedge's non-linear scale.
  function updateVolume(event: React.PointerEvent<HTMLLabelElement>) {
    const { left, width } = event.currentTarget.getBoundingClientRect();
    if (!width) return;
    const next = positionToVolume((100 * (event.clientX - left)) / width);
    if (next !== value) onValueChange(next);
  }

  return (
    <div
      data-slot="volume-slider"
      className={cn(
        "flex flex-col gap-2.5 select-none",
        large ? "w-full" : "w-volume shrink-0",
        disabled && "opacity-50",
        className,
      )}
    >
      <label
        data-slot="volume-control"
        className={cn(
          "group/volume relative touch-none rounded-sm has-focus-visible:outline-2 has-focus-visible:outline-offset-1 has-focus-visible:outline-accent-dim",
          large ? "h-9" : "h-7",
          !disabled && "cursor-pointer",
        )}
        onPointerDown={(event) => {
          if (disabled || !event.isPrimary || event.button !== 0) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          updateVolume(event);
        }}
        onPointerMove={(event) => {
          if (
            !disabled &&
            event.isPrimary &&
            event.currentTarget.hasPointerCapture(event.pointerId)
          )
            updateVolume(event);
        }}
      >
        <input
          type="range"
          aria-label="Volume"
          aria-valuetext={`${value}%`}
          min={0}
          max={200}
          value={value}
          disabled={disabled}
          onChange={(event) => onValueChange(event.currentTarget.valueAsNumber)}
          className="peer pointer-events-none absolute inset-0 size-full opacity-0"
        />
        <span
          data-slot="volume-track"
          className="pointer-events-none absolute inset-0 bg-bg-b2"
          style={{ mask: `url("${trackMask}") 0 0 / 100% 100% no-repeat` }}
        >
          <span
            data-slot="volume-fill"
            className="absolute inset-[1.5px] bg-volume"
            style={{
              mask: `url("${fillMask}") 0 0 / 100% 100% no-repeat`,
              clipPath: `inset(0 ${100 - position}% 0 0)`,
            }}
          />
        </span>
        {!disabled && (
          <span
            data-slot="volume-tip"
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute bottom-full z-10 hidden -translate-x-1/2 -translate-y-3 rounded-md bg-bg-b1-t p-2.5 whitespace-nowrap shadow-float backdrop-blur-panel group-active/volume:block peer-focus-visible:block",
              value > 100 ? "text-accent" : "text-fg-a1",
            )}
            style={{ left: `${position}%` }}
          >
            {value} %
          </span>
        )}
      </label>
      {large && (
        <SliderScale>
          <span>0</span>
          <span className="absolute -translate-x-1/2" style={{ left: `${unityPosition}%` }}>
            100%
          </span>
          <span>200%</span>
        </SliderScale>
      )}
    </div>
  );
}

function VolumeControl({
  muted,
  onToggleMute,
  value,
  onValueChange,
  className,
  disabled,
}: Omit<VolumeSliderProps, "size"> & {
  muted: boolean;
  onToggleMute: () => void;
}) {
  return (
    <div data-slot="volume" className={cn("flex items-center gap-2", className)}>
      <MuteButton muted={muted} boosted={value > 100} onClick={onToggleMute} disabled={disabled} />
      <VolumeSlider
        disabled={disabled}
        value={muted ? 0 : value}
        onValueChange={(next) => {
          if (muted && next > 0) onToggleMute();
          onValueChange(next);
        }}
      />
    </div>
  );
}

export { VolumeControl, VolumeSlider };
