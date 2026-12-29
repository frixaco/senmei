import { Tabs as Primitive } from "@base-ui/react/tabs";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

function Tabs({ className, ...props }: Primitive.Root.Props) {
  return (
    <Primitive.Root
      data-slot="tabs"
      className={cn("flex min-h-0 min-w-0 flex-1 data-horizontal:flex-col", className)}
      {...props}
    />
  );
}

const tabsListVariants = cva(
  "flex shrink-0 gap-px data-horizontal:@container/tabs data-horizontal:h-12.5 data-horizontal:px-1.5 data-vertical:flex-col",
  {
    variants: { variant: { default: "bg-bg-b2", line: "bg-transparent" } },
    defaultVariants: { variant: "default" },
  },
);

function TabsList({
  className,
  variant,
  ...props
}: Primitive.List.Props & VariantProps<typeof tabsListVariants>) {
  return (
    <Primitive.List
      data-slot="tabs-list"
      data-variant={variant}
      className={cn(tabsListVariants({ variant }), className)}
      {...props}
    />
  );
}

function TabsTrigger({ className, ...props }: Primitive.Tab.Props) {
  return (
    <Primitive.Tab
      data-slot="tabs-trigger"
      className={cn(
        "group/tab relative inline-flex min-w-0 flex-1 items-center justify-center gap-2 px-2 text-sm text-fg-a3 hover:text-fg-a2 focus-visible:-outline-offset-2 data-active:text-fg-a2 data-disabled:text-fg-a4 [&>svg]:size-5",
        "after:absolute data-active:after:bg-accent data-horizontal:pb-0.5 data-horizontal:only:max-w-32 data-horizontal:after:inset-x-2 data-horizontal:after:bottom-0 data-horizontal:after:h-0.5",
        "data-vertical:min-h-control data-vertical:justify-start data-vertical:after:inset-y-0 data-vertical:after:end-0 data-vertical:after:w-0.5",
        "@max-sm/tabs:[&>svg]:hidden @max-sm/tabs:px-0.5",
        className,
      )}
      {...props}
    />
  );
}

function TabsContent({ className, ...props }: Primitive.Panel.Props) {
  return (
    <Primitive.Panel
      data-slot="tabs-content"
      className={cn("min-h-0 min-w-0 flex-1 overflow-auto", className)}
      {...props}
    />
  );
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants };
