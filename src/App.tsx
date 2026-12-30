import { useEffect, useRef, useState, type CSSProperties } from "react";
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
      <div className="p-8 flex flex-col">
        <div>
          <canvas ref={subtitles} id="subtitleCanvas" className="" />
          <div id="originalViewport" className="" aria-label="Original video view">
            <canvas ref={original} className="" aria-label="Original video" />
          </div>
          <div id="upscaledViewport" className="" aria-label="Upscaled video view">
            <canvas ref={upscaled} className="" aria-label="Upscaled video" />
          </div>

          <Player />
        </div>
      </div>
    </main>
  );
}
