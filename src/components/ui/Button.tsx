import Link from "next/link";
import { ArrowRight, LoaderCircle } from "lucide-react";
import { cn } from "@/lib/cn";

type ButtonVariant = "accent" | "secondary" | "outline" | "ghost" | "link";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  arrow?: boolean;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  ariaLabel?: string;
  loading?: boolean;
  disabled?: boolean;
}

const variants: Record<ButtonVariant, string> = {
  accent:
    "bg-accent text-[#0a1628] shadow-[0_1px_2px_rgba(0,20,52,0.08)] hover:bg-[#12ad3a] hover:shadow-[0_6px_16px_rgba(21,190,64,0.28)] active:bg-[#109c34] active:shadow-[0_1px_2px_rgba(0,20,52,0.08)]",
  secondary:
    "bg-secondary !text-white shadow-[0_1px_2px_rgba(0,20,52,0.1)] hover:bg-[#0086e6] hover:shadow-[0_6px_16px_rgba(0,150,255,0.28)] active:bg-[#0076cc]",
  outline:
    "bg-transparent border border-white/55 text-white shadow-none hover:bg-white/[0.12] hover:border-white/90 hover:shadow-[0_4px_14px_rgba(0,0,0,0.18)]",
  ghost:
    "bg-transparent text-primary hover:bg-light hover:shadow-[0_2px_8px_rgba(0,20,52,0.05)]",
  link: "bg-transparent text-secondary p-0 h-auto rounded-none shadow-none hover:text-[#0086e6]",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-5 text-[13px]",
  md: "h-11 px-7 text-[14px]",
  lg: "h-12 px-8 text-[15px] sm:h-[3.35rem] sm:px-9",
};

export function Button({
  children,
  href,
  variant = "accent",
  size = "md",
  arrow = false,
  className,
  onClick,
  type = "button",
  ariaLabel,
  loading = false,
  disabled = false,
}: ButtonProps) {
  const isDisabled = disabled || loading;

  const classes = cn(
    "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-semibold tracking-[-0.01em]",
    "transition-[transform,background-color,color,border-color,box-shadow,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
    !isDisabled && "hover:translate-x-1",
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary",
    !isDisabled && "active:translate-x-0.5 active:scale-[0.99]",
    isDisabled && "pointer-events-none cursor-not-allowed opacity-55",
    variant !== "link" && sizes[size],
    variants[variant],
    className
  );

  const content = (
    <>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
      />
      {loading ? (
        <LoaderCircle
          className={cn(
            "relative shrink-0 animate-spin",
            size === "lg" ? "size-[1.0625rem]" : "size-4",
            variant === "secondary" && "text-white"
          )}
          strokeWidth={2.25}
          aria-hidden
        />
      ) : null}
      <span
        className={cn(
          "relative",
          variant === "secondary" ? "text-white" : undefined
        )}
      >
        {children}
      </span>
      {arrow && !loading ? (
        <ArrowRight
          className={cn(
            "relative shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1",
            size === "lg" ? "size-[1.0625rem]" : "size-4",
            variant === "secondary" && "text-white"
          )}
          strokeWidth={2.5}
        />
      ) : null}
    </>
  );

  if (href && !isDisabled) {
    return (
      <Link href={href} className={classes} aria-label={ariaLabel}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={classes}
      aria-label={ariaLabel}
      aria-busy={loading || undefined}
      disabled={isDisabled}
    >
      {content}
    </button>
  );
}
