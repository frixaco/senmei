import type { ComponentProps, ReactNode } from "react";
import { cn } from "cn";
import { Slider } from "./slider";

function FieldLabel({
  hint,
  className,
  children,
  ...props
}: ComponentProps<"label"> & { hint?: ReactNode }) {
  return (
    <label
      data-slot="field-label"
      className={cn("flex min-w-0 flex-1 flex-col gap-1.25 text-lg leading-7 text-fg-2", className)}
      {...props}
    >
      {children}
      {hint && <span className="text-md leading-5 text-fg-a3">{hint}</span>}
    </label>
  );
}

function SettingTitle({ className, ...props }: ComponentProps<"h3">) {
  return (
    <h3
      data-slot="setting-title"
      className={cn("pt-5 pe-5 pb-1 ps-6 text-lg font-medium text-fg-a1", className)}
      {...props}
    />
  );
}

function Setting({
  label,
  hint,
  htmlFor,
  children,
  className,
  ...props
}: ComponentProps<"div"> & {
  label: string;
  hint?: ReactNode;
  htmlFor?: string;
}) {
  return (
    <div
      data-slot="setting"
      className={cn(
        "flex min-h-13 flex-wrap items-center justify-between gap-2.5 py-2.5 pe-5 ps-6 text-fg-a3",
        "[&>[data-slot=select-trigger]]:w-55 [&>[data-slot=toggle-group]]:w-45",
        className,
      )}
      {...props}
    >
      <label htmlFor={htmlFor} className="flex flex-col gap-0.75">
        {label}
        {hint && <small className="text-sm text-fg-a4">{hint}</small>}
      </label>
      {children}
    </div>
  );
}

function SettingSlider({
  label,
  value,
  valueText = String(value),
  className,
  ...props
}: ComponentProps<typeof Slider<number>> & {
  label: string;
  value: number;
  valueText?: string;
}) {
  return (
    <div data-slot="setting-slider" className="flex flex-col gap-2 px-5 pt-1.5 pb-3.75">
      <Setting label={label} className="min-h-11 py-1.5 pe-0 ps-1">
        <output className="inline-flex h-control w-value max-w-full items-center rounded-md bg-bg-b2 ps-3 pe-4.5 text-fg-a2 tabular-nums">
          {valueText}
        </output>
      </Setting>
      <Slider
        aria-label={label}
        aria-valuetext={valueText}
        value={value}
        className={className}
        {...props}
      />
    </div>
  );
}

export { FieldLabel, Setting, SettingSlider, SettingTitle };
