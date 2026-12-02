import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils/cn";

const textFieldVariants = cva(
  "w-full rounded-control border bg-surface text-foreground placeholder:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-60",
  {
    variants: {
      variant: {
        default: "border-border",
        invalid: "border-danger-text",
      },
      size: {
        sm: "min-h-9 px-3 text-sm",
        md: "min-h-11 px-3.5 text-sm",
        lg: "min-h-12 px-4 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
);

export type TextFieldProps = Omit<ComponentProps<"input">, "size"> &
  VariantProps<typeof textFieldVariants>;

export function TextField({
  className,
  size,
  variant,
  "aria-invalid": ariaInvalid,
  ...props
}: TextFieldProps): React.JSX.Element {
  const isInvalid = ariaInvalid === true || ariaInvalid === "true";
  const resolvedVariant = isInvalid ? "invalid" : variant;

  return (
    <input
      aria-invalid={ariaInvalid}
      className={cn(
        textFieldVariants({ size, variant: resolvedVariant }),
        className,
      )}
      {...props}
    />
  );
}
