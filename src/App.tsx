import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { VideoSize } from "../player";
import { useSenmei } from "./lib/use-senmei";

const player = import("../player");

function ProgressBar() {
  const [isHovering, setIsHovering] = useState(false);
  const { progress, duration, preview, seek } = useSenmei();

  return (
    <progress
      onPointerMove={(e: React.PointerEvent<HTMLProgressElement>) => {
        if (isHovering) {
          preview(e.currentTarget.value);
        }
      }}
      onPointerUp={() => {
        if (isHovering) {
          seek();
        }
      }}
      onPointerDown={() => {}}
      onPointerCancel={() => {}}

      onPointerEnter={() => setIsHovering(true)}
      onPointerLeave={() => setIsHovering(false)}

      value={progress}
      max={duration}
    />
  );
}

function Player() {
  const { isPlaying, play, pause, stop } = useSenmei();

  return (
    <div>
      <button
        onClick={async () => {
          if (isPlaying) {
            await play();
          } else {
            pause();
          }
        }}
      >
        Play/Pause
      </button>
      <button
        onClick={() => {
          stop();
        }}
      >
        Stop
      </button>

      <ProgressBar />
    </div>
  );
}

const PLAYLIST = [
  "https://rqbit.anitrack.frixaco.com/torrents/13/stream/0/[SubsPlease]%20Re%20Zero%20kara%20Hajimeru%20Isekai%20Seikatsu%20-%2085%20(1080p)%20[C0F3B0D6].mkv",
  "https://rqbit.anitrack.frixaco.com/torrents/5/stream/0/[SubsPlease]%20Fate%20Strange%20Fake%20-%2008%20(1080p)%20[1E8A7377].mkv",
];

export function App() {
  // TODO: init can mean 2 things: load gpu/shaders/etc. OR actual mkv
  const { init } = useSenmei();

  useEffect(() => {
    (async () => {
      await init();
    })();
  }, []);

  const original = useRef<HTMLCanvasElement>(null);
  const upscaled = useRef<HTMLCanvasElement>(null);
  const subtitles = useRef<HTMLCanvasElement>(null);

  // TODO: Benchmark button so users can see how good their machine is

  return (
    <main>
      <div>
        <Comparison>
          <canvas
            ref={subtitles}
            id="subtitleCanvas"
            className="pointer-events-none absolute inset-0 z-1 h-full w-full"
          />
          <div
            id="originalViewport"
            className="absolute inset-0 [clip-path:inset(0_calc(100%-var(--split))_0_0)]"
            aria-label="Original video view"
          >
            <canvas
              ref={original}
              className="h-full w-full object-contain bg-red-400"
              aria-label="Original video"
            />
          </div>
          <div
            id="upscaledViewport"
            className="absolute inset-0 [clip-path:inset(0_0_0_var(--split))]"
            aria-label="Upscaled video view"
          >
            <canvas
              ref={upscaled}
              className="h-full w-full object-contain bg-blue-400"
              aria-label="Upscaled video"
            />
          </div>
        </Comparison>

        <Player />
      </div>
    </main>
  );
}

function Comparison({ children }: { children: React.ReactNode }) {
  const [split, setSplit] = useState(50);
  const comparison = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={comparison}
      id="comparison"
      className="relative aspect-video max-h-[70dvh] isolate"
      style={{ "--split": `${split}%` } as CSSProperties}
    >
      {/* Clip full-size layers so moving the divider never resizes either frame. */}
      {children}
      <button
        id="comparisonDivider"
        className="absolute top-1/2 left-(--split) -translate-x-1/2 touch-none"
        type="button"
        role="slider"
        aria-label="Original and upscaled split"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(split)}
        aria-valuetext={`${Math.round(split)}% original, ${Math.round(100 - split)}% upscaled`}
        aria-orientation="horizontal"
        onPointerDown={(event) => {
          if (event.button === 0) event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
          const { left, width } = comparison.current!.getBoundingClientRect();
          if (width > 0)
            setSplit(Math.max(0, Math.min(100, ((event.clientX - left) / width) * 100)));
        }}
        onKeyDown={(event) => {
          const step = event.shiftKey ? 10 : 1;
          switch (event.key) {
            case "ArrowLeft":
              setSplit(Math.max(0, split - step));
              break;
            case "ArrowRight":
              setSplit(Math.min(100, split + step));
              break;
            case "Home":
              setSplit(0);
              break;
            case "End":
              setSplit(100);
              break;
            default:
              return;
          }
          event.preventDefault();
        }}
      >
        ↔
      </button>
    </div>
  );
}
