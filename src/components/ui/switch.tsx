import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import { cn } from "cn";

function Switch({
  className,
  size = "default",
  ...props
}: SwitchPrimitive.Root.Props & { size?: "sm" | "default" }) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      className={cn(
        "inline-flex h-control w-17 shrink-0 gap-0.75 rounded-md bg-bg-b2 p-0.75 text-sm select-none data-checked:flex-row-reverse data-disabled:opacity-40 data-[size=sm]:h-7 data-[size=sm]:w-15",
        "after:grid after:flex-1 after:place-items-center after:rounded-switch after:bg-bg-a4 after:text-fg-a3 after:content-['OFF'] data-checked:after:bg-accent-bg data-checked:after:text-accent data-checked:after:content-['ON']",
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className="aspect-square h-full rounded-switch bg-fg-a4 data-checked:bg-accent-dim"
      />
    </SwitchPrimitive.Root>
  );
}

export { Switch };
