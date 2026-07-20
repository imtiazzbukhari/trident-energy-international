"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

/** Fast route transition indicator - skips blocking the first paint. */
export function PageLoader() {
  const pathname = usePathname();
  const firstLoad = useRef(true);
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (firstLoad.current) {
      firstLoad.current = false;
      return;
    }

    setVisible(true);
    setLeaving(false);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hold = reduce ? 40 : 120;
    const fade = reduce ? 80 : 180;

    const leaveTimer = window.setTimeout(() => setLeaving(true), hold);
    const hideTimer = window.setTimeout(() => setVisible(false), hold + fade);

    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(hideTimer);
    };
  }, [pathname]);

  if (!visible) return null;

  return (
    <div
      className={cn(
        "pointer-events-none fixed inset-0 z-[100] flex items-center justify-center bg-white/90 transition-opacity duration-180 ease-[cubic-bezier(0.16,1,0.3,1)]",
        leaving ? "opacity-0" : "opacity-100"
      )}
      aria-hidden
    >
      <div className="flex flex-col items-center gap-4">
        <div className="relative h-8 w-[6.5rem] overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/logo.png"
            alt=""
            width={120}
            height={48}
            className="h-full w-auto object-contain opacity-90"
            decoding="async"
          />
        </div>
        <div className="h-[2px] w-20 overflow-hidden rounded-full bg-[#e8eef4]">
          <span className="block h-full w-full origin-left animate-[loader-bar_0.7s_cubic-bezier(0.16,1,0.3,1)_infinite] bg-gradient-to-r from-[#15be40] to-[#0096ff]" />
        </div>
      </div>
    </div>
  );
}
