import { cn } from "cn";
import sprite from "./icons.svg?no-inline";

type IconName =
  | "add"
  | "arrow-down"
  | "arrow-left"
  | "arrow-right"
  | "arrow-up"
  | "artist"
  | "audio"
  | "backward-10-sec"
  | "check"
  | "chevron-down"
  | "chevron-left"
  | "chevron-right"
  | "chevron-up"
  | "close"
  | "edit"
  | "expand-sidebar"
  | "file"
  | "folder"
  | "forward-10-sec"
  | "fullscreen"
  | "grid"
  | "home"
  | "info"
  | "interface"
  | "link"
  | "list"
  | "lists"
  | "maximize"
  | "minimize"
  | "more"
  | "move"
  | "next"
  | "open"
  | "pause"
  | "pip"
  | "play"
  | "playback"
  | "playback-settings"
  | "playlist"
  | "previous"
  | "queue"
  | "recent"
  | "refresh"
  | "remove"
  | "repeat"
  | "replay"
  | "search"
  | "settings"
  | "shuffle"
  | "sidebar"
  | "sidebar-left"
  | "sort"
  | "speed"
  | "stop"
  | "streaming"
  | "subtitles"
  | "swap"
  | "thumbnail"
  | "ui"
  | "video"
  | "volume"
  | "window"
  | "zoom";

const twoTone = new Set(["audio", "playback", "playlist", "queue", "subtitles", "video"]);

function Icon({ name, className, ...props }: React.ComponentProps<"svg"> & { name: IconName }) {
  const href = `${sprite}#${name}`;
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={cn("block size-6 shrink-0", className)}
      {...props}
    >
      {twoTone.has(name) ? (
        <>
          <use href={href} className="group-data-active/tab:hidden" />
          <use href={`${href}-tt`} className="hidden group-data-active/tab:block" />
        </>
      ) : (
        <use href={href} />
      )}
    </svg>
  );
}

export { Icon, type IconName };
