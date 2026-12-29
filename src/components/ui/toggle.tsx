import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const toggleVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-1.5 rounded-sm text-sm font-semibold tracking-icon text-fg-a2 enabled:hover:bg-hover data-pressed:text-accent data-disabled:text-fg-a4",
  {
    variants: {
      variant: { default: "", outline: "border border-divider" },
      size: { default: "h-control min-w-icon-button", sm: "h-7 min-w-icon-button", lg: "size-11" },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

function Toggle({
  className,
  variant,
  size,
  ...props
}: TogglePrimitive.Props & VariantProps<typeof toggleVariants>) {
  return (
    <TogglePrimitive
      data-slot="toggle"
      className={cn(toggleVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Toggle, toggleVariants };
