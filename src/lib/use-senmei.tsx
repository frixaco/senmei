import { useCallback, useState } from "react";

export function useSenmei() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [progress, setProgress] = useState(0);

  const init = useCallback(async () => {}, []);
  const play = useCallback(async (...args: any[]) => {}, []);
  const pause = useCallback(() => {}, []);
  const stop = useCallback(() => {}, []);
  // TODO: better name for s, preview, seek, progress and duration
  const preview = useCallback((s: number) => {}, []);
  const seek = useCallback(() => {}, []);

  return {
    init,
    play,
    pause,
    stop,
    preview,
    seek,
    isPlaying,
    progress,
    duration,
  };
}
