import { cn } from "cn";

export const menuVariants = {
  content:
    "max-w-(--available-width) max-h-(--available-height) overflow-x-hidden overflow-y-auto rounded-lg bg-bg-a3-t p-1 text-fg-a2 shadow-float backdrop-blur-panel",
  item: cn(
    "grid min-h-12 w-full cursor-pointer grid-flow-col grid-cols-[auto_1fr] items-center gap-2.5 rounded-md px-3.5 py-0.5 text-left wrap-anywhere select-none",
    "data-[inset=true]:pl-12 data-checked:bg-bg-a2 data-highlighted:bg-bg-a2 data-popup-open:bg-bg-a2",
    "data-disabled:pointer-events-none data-disabled:bg-transparent data-disabled:text-fg-a4",
  ),
  label: "px-3.5 py-2.5 text-fg-a3 data-[inset=true]:pl-12",
  shortcut: "justify-self-end whitespace-nowrap text-fg-a3",
  indicator: "grid justify-self-end text-accent data-unchecked:invisible",
  separator: "h-px bg-divider-dim",
};
