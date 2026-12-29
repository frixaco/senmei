import { cn } from "cn";
import { field } from "./input";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(field, "h-textarea resize-none py-2", className)}
      {...props}
    />
  );
}

export { Textarea };
