import { useRef, useState, type CSSProperties } from "react";
import type { VideoSize } from "../player";

const player = import("../player");

export function App() {
  const url = useRef<HTMLInputElement>(null);
  const originalVideo = useRef<HTMLCanvasElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const subtitles = useRef<HTMLCanvasElement>(null);
  const [status, setStatus] = useState("Pick an image");
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>();
  const [benchmark, setBenchmark] = useState(false);
  const [video, setVideo] = useState<"idle" | "loading" | "playing">("idle");
  const [size, setSize] = useState<VideoSize>();

  async function start(source: string | File) {
    if (source instanceof File) setStatus(`Loading: ${source.name}`);
    if (video === "idle") setVideo("loading");
    const { play } = await player;
    await play(source, {
      canvas: canvas.current!,
      originalVideo: originalVideo.current!,
      subtitles: subtitles.current!,
      onPlaying() {
        setVideo("playing");
        setStatus("Playing");
      },
      onResize: setSize,
    });
    if (source instanceof File) setStatus(`Playing: ${source.name}`);
  }

  function selectImage(file: File | null) {
    setImage(file);
    setBenchmark(false);
    if (!file) {
      setPreview(undefined);
      setStatus("Pick an image");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== "string") return;
      setPreview(reader.result);
      setStatus(`Loaded: ${file.name}`);
    };
    reader.onerror = () => {
      setPreview(undefined);
      setStatus(`Failed: ${reader.error?.message ?? "unable to read file"}`);
    };
    reader.readAsDataURL(file);
  }

  return (
    <main>
      <section>
        <button id="playMkv" onClick={() => start(url.current!.value)}>
          Play
        </button>
        <input
          ref={url}
          type="url"
          id="videoUrl"
          defaultValue="https://rqbit.anitrack.frixaco.com/torrents/13/stream/0/[SubsPlease]%20Re%20Zero%20kara%20Hajimeru%20Isekai%20Seikatsu%20-%2085%20(1080p)%20[C0F3B0D6].mkv"
        />
        <input
          type="file"
          id="inputMkv"
          accept=".mkv,video/x-matroska"
          onChange={(event) => {
            const file = event.currentTarget.files?.[0];
            if (file) void start(file);
          }}
        />
        <input
          type="file"
          id="inputImg"
          accept="image/*"
          onChange={(event) => selectImage(event.currentTarget.files?.[0] ?? null)}
        />
        <button id="processBtn">Process</button>
        <button id="benchmarkBtn" disabled={!image} onClick={() => setBenchmark(true)}>
          Benchmark
        </button>
        <button id="saveBtn" disabled>
          Save output PNG
        </button>
        <pre id="status">{status}</pre>
        {benchmark && image && (
          <dialog open id="benchmarkPopup" className="z-1">
            <pre id="benchmarkMeta">{`Benchmark\nFile: ${image.name}\nStatus: pipeline placeholder`}</pre>
            <button id="benchmarkCloseBtn" onClick={() => setBenchmark(false)}>
              Close
            </button>
          </dialog>
        )}
      </section>
      <section>
        <div>
          <span id="originalLabel">
            {size
              ? `Original · ${size.original.width}×${size.original.height} · no Anime4K`
              : "Original · no Anime4K"}
          </span>{" "}
          <span id="upscaledLabel">
            {size ? `Anime4K · ${size.output.width}×${size.output.height}` : "Anime4K · 2×"}
          </span>
        </div>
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
            <img
              id="original"
              src={preview}
              hidden={!preview || video === "playing"}
              className="h-full w-full object-contain"
              alt="Original source preview"
            />
            <canvas
              ref={originalVideo}
              id="originalVideo"
              hidden={video !== "playing"}
              className="h-full w-full object-contain"
              aria-label="Original video"
            />
          </div>
          <div
            id="upscaledViewport"
            className="absolute inset-0 [clip-path:inset(0_0_0_var(--split))]"
            aria-label="Upscaled video view"
          >
            <canvas
              ref={canvas}
              id="canvas"
              hidden={video === "idle"}
              className="h-full w-full object-contain"
              aria-label="Upscaled video"
            />
          </div>
        </Comparison>
        <div>
          <button id="pause">Pause</button>
          <button id="stop">Stop</button>
          <progress id="seekbar" value={0} />
        </div>
      </section>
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
