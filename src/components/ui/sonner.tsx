import { Toaster as Sonner, type ToasterProps } from "sonner";
import { Icon } from "./icon";

function Toaster({ icons, toastOptions, ...props }: ToasterProps) {
  return (
    <Sonner
      theme="dark"
      position="bottom-center"
      icons={{
        success: <Icon name="check" className="size-5" />,
        info: <Icon name="info" className="size-5" />,
        error: <Icon name="info" className="size-5 text-danger" />,
        warning: <Icon name="info" className="size-5" />,
        loading: <Icon name="refresh" className="size-5 motion-safe:animate-spin" />,
        close: <Icon name="close" className="size-5" />,
        ...icons,
      }}
      toastOptions={{
        unstyled: true,
        ...toastOptions,
        classNames: {
          toast:
            "flex max-w-full items-center gap-2.5 rounded-md bg-bg-b1-t px-3.5 py-2.5 font-sans text-md leading-ui text-fg-a1 shadow-float backdrop-blur-panel",
          icon: "shrink-0 text-accent",
          description: "text-sm text-fg-a3",
          actionButton:
            "h-control cursor-pointer rounded-md border-0 bg-accent-bg px-2 font-[inherit] font-semibold text-accent hover:bg-accent-hover",
          cancelButton: "cursor-pointer border-0 bg-transparent font-[inherit] text-fg-a2",
          closeButton: "cursor-pointer border-0 bg-transparent p-0 text-fg-a2",
          ...toastOptions?.classNames,
        },
      }}
      {...props}
    />
  );
}

export { Toaster };
