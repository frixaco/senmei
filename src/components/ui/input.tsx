import { Input as InputPrimitive } from "@base-ui/react/input";
import { cn } from "cn";

const field =
  "w-full min-w-0 rounded-md border-2 border-bg-a4 bg-bg-b2 ps-3 pe-4.5 text-fg-a2 outline-none placeholder:text-fg-a4 focus-within:border-accent-bg aria-invalid:border-danger-bg disabled:opacity-40";

function Input({ className, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive data-slot="input" className={cn(field, "h-field", className)} {...props} />
  );
}

export { Input, field };
