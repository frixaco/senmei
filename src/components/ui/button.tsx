import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-1.5 rounded-md text-md font-semibold whitespace-nowrap select-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-accent-bg text-accent enabled:hover:bg-accent-hover",
        secondary: "bg-bg-a3 text-fg-a2 enabled:hover:bg-bg-a1",
        outline: "border border-divider text-fg-a2 enabled:hover:bg-bg-a1",
        ghost: "text-fg-a2 enabled:hover:bg-hover",
        destructive: "bg-danger-bg text-danger enabled:hover:bg-bg-a1",
        link: "text-accent enabled:hover:underline",
        well: "w-full shrink rounded-sm bg-bg-b2 font-normal text-fg-a3 enabled:hover:bg-bg-a4 enabled:hover:text-fg-a2",
      },
      size: {
        default: "h-control min-w-25 px-2 py-1",
        xs: "h-6 px-1.5 text-sm",
        sm: "h-control px-3",
        lg: "h-11 px-4",
        icon: "h-control w-icon-button",
        "icon-xs": "size-6",
        "icon-sm": "h-7 w-icon-button",
        "icon-lg": "size-11",
      },
    },
    compoundVariants: [
      {
        size: ["icon", "icon-sm", "icon-xs", "icon-lg"],
        class:
          "rounded-sm text-sm tracking-icon aria-expanded:text-accent aria-pressed:text-accent data-popup-open:text-accent disabled:text-fg-a4 disabled:opacity-100",
      },
    ],
    defaultVariants: { variant: "default", size: "default" },
  },
);

function Button({
  className,
  variant,
  size,
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  const icon = size?.startsWith("icon");
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(
        buttonVariants({ variant: variant ?? (icon ? "ghost" : "default"), size }),
        className,
      )}
      {...props}
    />
  );
}

export { Button, buttonVariants };
