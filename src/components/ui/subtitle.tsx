import { useRef, type ReactNode } from "react";
import { cn } from "cn";
import { Button } from "./button";
import { Icon } from "./icon";
import { Separator } from "./separator";
import { Slider } from "./slider";

const minSize = 50;
const maxSize = 200;

type SubtitleLayout = {
  /** Percent of the video height above the bottom edge. */
  offset: number;
  /** Percent of the base font size. */
  size: number;
};

function Subtitle({
  children,
  offset = 8,
  size = 100,
  onLayoutChange,
  className,
}: Partial<SubtitleLayout> & {
  children: ReactNode;
  onLayoutChange?: (layout: SubtitleLayout) => void;
  className?: string;
}) {
  const drag = useRef<((x: number, y: number) => void) | null>(null);
  const grip = useRef<HTMLSpanElement>(null);

  function move(element: HTMLElement, next: number) {
    const height = element.offsetParent?.clientHeight;
    if (!height) return;
    const bounds = element.getBoundingClientRect();
    const top = grip.current?.getBoundingClientRect().top ?? bounds.top;
    const limit = 100 * (1 - (bounds.bottom - top) / height);
    onLayoutChange?.({ size, offset: Math.max(0, Math.min(limit, next)) });
  }

  function startDrag(event: React.PointerEvent<HTMLDivElement>) {
    const { currentTarget, clientY, pointerId } = event;
    const height = currentTarget.offsetParent?.clientHeight;
    if (!onLayoutChange || !event.isPrimary || event.button !== 0 || !height) return;
    currentTarget.setPointerCapture(pointerId);
    if ((event.target as Element).hasAttribute("data-resize")) {
      const rect = currentTarget.getBoundingClientRect();
      const distance = (x: number, y: number) =>
        Math.hypot(x - rect.left - rect.width / 2, y - rect.bottom);
      const initial = distance(event.clientX, clientY);
      drag.current = (x, y) => {
        const next = Math.round((size * distance(x, y)) / initial);
        onLayoutChange({ offset, size: Math.max(minSize, Math.min(maxSize, next)) });
      };
    } else {
      drag.current = (_, y) => move(currentTarget, offset + ((clientY - y) / height) * 100);
    }
  }

  return (
    <div
      data-slot="subtitle"
      className={cn(
        "absolute left-1/2 w-max max-w-4/5 -translate-x-1/2 text-center leading-tight font-semibold wrap-anywhere whitespace-pre-line text-white text-shadow-subtitle",
        onLayoutChange
          ? "cursor-move touch-none rounded-sm bg-accent-bg/25 px-4 py-2 outline outline-dashed outline-accent select-none"
          : "pointer-events-none",
        className,
      )}
      style={{
        bottom: `${offset}%`,
        fontSize: `calc(min(var(--text-subtitle), 5cqw) * ${size / 100})`,
      }}
      onPointerDown={startDrag}
      onPointerMove={(event) => {
        if (event.isPrimary) drag.current?.(event.clientX, event.clientY);
      }}
      onLostPointerCapture={() => {
        drag.current = null;
      }}
    >
      {children}
      {onLayoutChange && (
        <>
          <span
            ref={grip}
            data-slot="subtitle-grip"
            role="slider"
            tabIndex={0}
            aria-orientation="vertical"
            aria-label="Subtitle position"
            aria-valuenow={Math.round(offset)}
            className="absolute bottom-full left-1/2 grid h-6 w-icon-button -translate-x-1/2 -translate-y-2.5 cursor-move place-items-center rounded-sm bg-accent text-fg-b1"
            onKeyDown={(event) => {
              const next = { ArrowUp: offset + 1, ArrowDown: offset - 1, Home: 0, End: 100 }[
                event.key
              ];
              if (next === undefined) return;
              event.preventDefault();
              move(event.currentTarget.parentElement!, next);
            }}
          >
            <Icon name="move" className="size-4" />
          </span>
          {[
            "top-0 left-0 cursor-nwse-resize",
            "top-0 left-full cursor-nesw-resize",
            "top-full left-0 cursor-nesw-resize",
            "top-full left-full cursor-nwse-resize",
          ].map((corner) => (
            <span
              key={corner}
              data-resize=""
              className={cn(
                "absolute size-2.5 -translate-1/2 rounded-xs border border-accent bg-bg-b2",
                corner,
              )}
            />
          ))}
        </>
      )}
    </div>
  );
}

function SubtitleToolbar({
  size,
  onSizeChange,
  onReset,
  onDone,
  className,
}: {
  size: number;
  onSizeChange: (size: number) => void;
  onReset: () => void;
  onDone: () => void;
  className?: string;
}) {
  return (
    <div
      data-slot="subtitle-toolbar"
      role="group"
      aria-label="Subtitle positioning"
      className={cn(
        "inline-flex max-w-full items-center gap-3 rounded-lg bg-bg-b1-t p-2 ps-4 whitespace-nowrap text-fg-a3 backdrop-blur-panel",
        className,
      )}
    >
      <span className="inline-flex items-center gap-3 max-sm:hidden @max-xl:hidden">
        <Icon name="move" className="size-5" />
        Drag to move
        <Separator orientation="vertical" />
        Size
      </span>
      <Slider
        aria-label="Subtitle size"
        aria-valuetext={`${size}%`}
        className="w-value min-w-12"
        min={minSize}
        max={maxSize}
        value={size}
        onValueChange={onSizeChange}
      />
      <output className="tabular-nums">{size}%</output>
      <Button variant="secondary" size="sm" onClick={onReset}>
        Reset
      </Button>
      <Button size="sm" onClick={onDone}>
        Done
      </Button>
    </div>
  );
}

export { Subtitle, SubtitleToolbar, type SubtitleLayout };
