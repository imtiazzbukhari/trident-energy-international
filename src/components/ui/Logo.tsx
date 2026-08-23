import Link from "next/link";
import { cn } from "@/lib/cn";

interface LogoProps {
  variant?: "color" | "light";
  className?: string;
  priority?: boolean;
  onClick?: () => void;
  /** CMS logo URL - same visual slot, no layout change */
  src?: string;
  title?: string;
}

export function Logo({
  variant = "color",
  className,
  onClick,
  src = "/brand/logo.png",
  title = "Trident Energy International",
}: LogoProps) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className={cn(
        "inline-flex shrink-0 items-center leading-none transition-opacity duration-300 hover:opacity-90 focus-visible:outline-none",
        className
      )}
      aria-label={`${title} home`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1024 409"
        className="h-[38px] w-[95px] sm:h-[44px] sm:w-[110px] lg:h-[48px] lg:w-[120px]"
        role="img"
        aria-labelledby="trident-logo-title"
      >
        <title id="trident-logo-title">{title}</title>
        <image
          href={src || "/brand/logo.png"}
          width="1024"
          height="409"
          preserveAspectRatio="xMidYMid meet"
          style={
            variant === "light"
              ? { filter: "brightness(0) invert(1)" }
              : undefined
          }
        />
      </svg>
    </Link>
  );
}
