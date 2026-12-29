import { Slider as SliderPrimitive } from "@base-ui/react/slider";
import { cn } from "cn";

function Slider<Value extends number | readonly number[]>({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  orientation = "horizontal",
  "aria-label": label,
  "aria-valuetext": valueText,
  scale,
  ...props
}: SliderPrimitive.Root.Props<Value> & { scale?: readonly (string | number)[] }) {
  const initial = value ?? defaultValue;
  const count = Array.isArray(initial) ? initial.length : 1;
  const vertical = orientation === "vertical";

  return (
    <SliderPrimitive.Root<Value>
      className={(state) =>
        cn(
          "flex gap-2.5 select-none data-disabled:opacity-50",
          vertical ? "h-full min-h-40" : "w-full flex-col",
          typeof className === "function" ? className(state) : className,
        )
      }
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      orientation={orientation}
      thumbAlignment={vertical || count > 1 ? "edge" : "center"}
      {...props}
    >
      <SliderPrimitive.Control
        data-slot="slider-control"
        className={cn(
          "relative cursor-pointer touch-none rounded-md bg-bg-b2 p-0.5 before:absolute data-disabled:cursor-default",
          vertical
            ? "w-4 before:inset-y-0 before:-inset-x-1"
            : "h-4 before:inset-x-0 before:-inset-y-1",
        )}
      >
        <SliderPrimitive.Track data-slot="slider-track" className="size-full">
          <SliderPrimitive.Indicator
            data-slot="slider-range"
            className={cn(
              "rounded-sm bg-accent-bg",
              count === 1 && (vertical ? "min-h-3" : "min-w-3"),
            )}
          />
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute",
              vertical
                ? "inset-x-0.75 inset-y-0 [clip-path:inset(1%_0)]"
                : "inset-x-0 inset-y-0.75 [clip-path:inset(0_1%)]",
            )}
            style={{
              backgroundImage: `repeating-linear-gradient(${vertical ? 0 : 90}deg, transparent 0 calc(5% - 1px), var(--color-accent-bg-dark) calc(5% - 1px) 5%)`,
            }}
          />
          {Array.from({ length: count }, (_, index) => (
            <SliderPrimitive.Thumb
              data-slot="slider-thumb"
              key={index}
              index={index}
              aria-label={label}
              aria-valuetext={valueText}
              className={cn(
                "rounded-sm bg-accent-dim has-focus-visible:outline-2 has-focus-visible:outline-offset-1 has-focus-visible:outline-accent",
                vertical ? "h-2 w-6" : "h-6 w-2",
              )}
              style={
                !vertical && count === 1 && !props.thumbAlignment
                  ? { translate: "-100% -50%" }
                  : undefined
              }
            />
          ))}
        </SliderPrimitive.Track>
      </SliderPrimitive.Control>
      {scale && (
        <SliderScale className={vertical ? "flex-col-reverse" : undefined}>
          {scale.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </SliderScale>
      )}
    </SliderPrimitive.Root>
  );
}

function SliderScale({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="slider-scale"
      aria-hidden="true"
      className={cn("relative flex justify-between text-sm text-fg-a3", className)}
      {...props}
    />
  );
}

export { Slider, SliderScale };
