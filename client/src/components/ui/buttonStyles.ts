export type ButtonVariant = "primary" | "secondary" | "soft";
export type ButtonSize = "sm" | "md" | "lg";

const baseStyles =
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:pointer-events-none disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-primary text-on-primary hover:bg-primary-hover",
  secondary:
    "border border-border bg-surface-card text-text hover:bg-surface-muted",
  soft: "bg-primary-soft text-primary-hover hover:bg-primary-accent/20",
};

const sizes: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3 text-base",
};

export const buttonStyles = (
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className = "",
) => `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;