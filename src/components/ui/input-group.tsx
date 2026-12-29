import { Input as InputPrimitive } from "@base-ui/react/input";
import { cn } from "cn";
import { Button } from "./button";
import { field } from "./input";

function InputGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-group"
      role="group"
      className={cn(
        field,
        "flex min-h-field flex-wrap items-center gap-2.5 has-[:is(input,textarea):disabled]:opacity-40 has-aria-invalid:border-danger-bg",
        "has-[textarea]:min-h-textarea has-[textarea]:items-start has-[textarea]:py-2 has-[[data-align^=block]]:py-2",
        className,
      )}
      {...props}
    />
  );
}

function InputGroupAddon({
  className,
  align = "inline-start",
  ...props
}: React.ComponentProps<"div"> & {
  align?: "inline-start" | "inline-end" | "block-start" | "block-end";
}) {
  return (
    <div
      data-slot="input-group-addon"
      data-align={align}
      className={cn(
        "flex cursor-text items-center gap-2 text-fg-a3 select-none [&>svg]:size-5",
        align.startsWith("block") && "basis-full",
        align.endsWith("start") ? "order-first" : "order-last",
        className,
      )}
      onClick={(event) => {
        if (!(event.target as Element).closest("button")) {
          event.currentTarget.parentElement?.querySelector<HTMLElement>("input, textarea")?.focus();
        }
      }}
      {...props}
    />
  );
}

function InputGroupButton({
  variant = "ghost",
  size = "xs",
  ...props
}: React.ComponentProps<typeof Button>) {
  return <Button size={size} variant={variant} {...props} />;
}

function InputGroupText({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="input-group-text"
      className={cn("inline-flex items-center gap-2 text-fg-a3", className)}
      {...props}
    />
  );
}

const control = "min-w-0 flex-1 bg-transparent outline-none placeholder:text-fg-a4";

function InputGroupInput({ className, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive data-slot="input-group-control" className={cn(control, className)} {...props} />
  );
}

function InputGroupTextarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="input-group-control"
      className={cn(control, "resize-none self-stretch", className)}
      {...props}
    />
  );
}

export {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupInput,
  InputGroupTextarea,
};
