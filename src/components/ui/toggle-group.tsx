import { Toggle } from "@base-ui/react/toggle";
import { ToggleGroup as Group } from "@base-ui/react/toggle-group";
import type { VariantProps } from "class-variance-authority";
import { cn } from "cn";
import type { toggleVariants } from "./toggle";

type Options = VariantProps<typeof toggleVariants>;

function ToggleGroup({
  className,
  size = "default",
  variant,
  spacing = 0.5,
  style,
  ...props
}: Group.Props & Options & { spacing?: number }) {
  return (
    <Group
      data-slot="toggle-group"
      data-size={size}
      data-variant={variant}
      className={cn(
        "flex max-w-full rounded-md bg-bg-b2 p-0.5 data-disabled:opacity-40 data-vertical:flex-col data-[variant=outline]:outline data-[variant=outline]:outline-divider",
        "[--item-height:--spacing(10)] data-[size=sm]:[--item-height:--spacing(8.5)] data-[size=lg]:[--item-height:--spacing(11)]",
        className,
      )}
      style={(state) => ({
        gap: `calc(${spacing} * var(--spacing))`,
        ...(typeof style === "function" ? style(state) : style),
      })}
      {...props}
    />
  );
}

function ToggleGroupItem({ className, size, variant, ...props }: Toggle.Props & Options) {
  return (
    <Toggle
      data-slot="toggle-group-item"
      data-size={size}
      data-variant={variant}
      className={cn(
        "inline-flex min-h-(--item-height) min-w-0 flex-1 items-center justify-center gap-1.5 rounded-sm bg-bg-a4 px-2.5 whitespace-nowrap text-fg-a3 enabled:hover:text-fg-a2 data-pressed:bg-accent-bg data-pressed:text-accent data-pressed:hover:text-accent",
        "data-[size=sm]:min-h-8.5 data-[size=lg]:min-h-11 data-[variant=outline]:border data-[variant=outline]:border-divider",
        className,
      )}
      {...props}
    />
  );
}

export { ToggleGroup, ToggleGroupItem };
