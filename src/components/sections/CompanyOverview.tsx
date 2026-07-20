"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function CompanyOverview() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (playing) void video.play().catch(() => setPlaying(false));
    else video.pause();
  }, [playing]);

  return (
    <section className="band bg-white">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-24">
          <div>
            <p className="kicker mb-5 text-secondary">Company overview</p>
            <h2 className="max-w-[28rem] text-[clamp(1.85rem,3.2vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.02em] text-primary">
              Your trusted power{" "}
              <span className="text-secondary">solutions</span> partner
            </h2>
            <div className="mt-8 max-w-[28rem] space-y-4 text-[1.0625rem] leading-relaxed text-muted">
              <p>
                Trident Energy International is a diversified energy company with
                over 25 years of experience in the petroleum sector, now leading
                the way in solar energy solutions.
              </p>
              <p>
                With a strong commitment to innovation and sustainability, we
                deliver reliable, integrated energy services across global
                markets.
              </p>
              <p>
                Our hybrid approach ensures energy security while supporting the
                transition to cleaner, renewable sources.
              </p>
            </div>
            <div className="mt-10">
              <Button href="/about" variant="secondary" arrow size="lg">
                More about Trident
              </Button>
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden bg-light lg:min-h-[34rem] lg:aspect-auto">
            <video
              ref={videoRef}
              className="absolute inset-0 h-full w-full object-cover"
              src="/videos/company.mp4"
              poster="/images/company-building.png"
              muted
              loop
              playsInline
              preload="none"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <button
              type="button"
              onClick={() => setPlaying((v) => !v)}
              className="absolute top-1/2 left-1/2 flex size-[4.75rem] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-secondary text-white shadow-none"
              aria-label={playing ? "Pause video" : "Play video"}
            >
              {playing ? (
                <Pause className="size-7 fill-current" />
              ) : (
                <Play className="size-7 fill-current pl-1" />
              )}
            </button>
            <p className="absolute bottom-7 left-7 max-w-[15rem] text-[1.125rem] font-bold leading-snug text-white">
              Engineering excellence.
              <br />
              Powering confidence.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
