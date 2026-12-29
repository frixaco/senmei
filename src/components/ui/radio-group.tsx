import { Radio } from "@base-ui/react/radio";
import { RadioGroup as Group } from "@base-ui/react/radio-group";
import { cn } from "cn";
import { Icon } from "./icon";

function RadioGroup({ className, ...props }: Group.Props) {
  return <Group data-slot="radio-group" className={cn("grid gap-3", className)} {...props} />;
}

function RadioGroupItem({
  className,
  children,
  meta,
  ...props
}: Radio.Root.Props & { meta?: React.ReactNode }) {
  return (
    <Radio.Root
      data-slot="radio-group-item"
      className={cn(
        "flex min-w-0 items-center gap-2.5 rounded-sm text-start text-fg-a1 hover:text-fg-2 data-disabled:text-fg-a4",
        className,
      )}
      {...props}
    >
      <Radio.Indicator
        keepMounted
        data-slot="radio-group-indicator"
        className="grid size-control shrink-0 place-items-center text-accent data-unchecked:invisible"
      >
        <Icon name="check" />
      </Radio.Indicator>
      {children != null && (
        <span
          className="flex-1 truncate"
          title={typeof children === "string" ? children : undefined}
        >
          {children}
        </span>
      )}
      {meta != null && <span className="shrink-0 pe-1 text-fg-a3 tabular-nums">{meta}</span>}
    </Radio.Root>
  );
}

export { RadioGroup, RadioGroupItem };
