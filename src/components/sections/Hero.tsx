"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { useLocale } from "@/i18n/LocaleProvider";
import type { HeroContent } from "@/cms/types";
import { optimizedLocalSrc } from "@/lib/media";

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero({ cms }: { cms?: HeroContent | null }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const [videoReady, setVideoReady] = useState(false);
  const { t, locale } = useLocale();
  const reduceMotion = useReducedMotion();

  const useCms = Boolean(cms) && locale === "en";
  const kicker = useCms ? cms!.kicker : t.hero.kicker;
  const title = useCms ? cms!.title : t.hero.title;
  const subtitle = useCms ? cms!.subtitle : t.hero.subtitle;
  const cta = useCms ? cms!.ctaLabel : t.hero.cta;
  const ctaHref = cms?.ctaHref || "/solutions";
  const videoUrl = cms?.videoUrl || "/videos/hero.mp4";
  const poster = optimizedLocalSrc(
    cms?.posterImage && cms.posterImage !== "/images/hero-datacenter.png"
      ? cms.posterImage
      : "/images/hero-datacenter-poster.jpg"
  );

  useEffect(() => {
    if (reduceMotion) return;
    const enable = () => setVideoReady(true);
    let idleId: number | undefined;
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    const timeoutId = window.setTimeout(enable, mobile ? 2200 : 1600);

    if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(enable, { timeout: 1800 });
    }

    return () => {
      window.clearTimeout(timeoutId);
      if (idleId !== undefined && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
    };
  }, [reduceMotion]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !videoReady) return;
    if (playing) void video.play().catch(() => setPlaying(false));
    else video.pause();
  }, [playing, videoReady]);

  const reveal = (delay: number) =>
    reduceMotion
      ? { initial: false, animate: { opacity: 1, y: 0 } }
      : {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.85, delay, ease },
        };

  return (
    <section className="relative mt-16 overflow-hidden bg-dark lg:mt-[4.25rem]">
      <div className="hero-media relative flex h-[min(72svh,42rem)] min-h-[30rem] items-end overflow-hidden sm:h-[min(76svh,46rem)]">
        <motion.div
          className="absolute inset-0"
          initial={reduceMotion ? false : { scale: 1.06 }}
          animate={{ scale: 1 }}
          transition={{ duration: 8, ease: [0.16, 1, 0.3, 1] }}
        >
          <Image
            src={poster}
            alt=""
            fill
            priority
            fetchPriority="high"
            quality={75}
            sizes="(max-width: 768px) 100vw, 100vw"
            className="scale-[1.02] object-cover object-center"
          />
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full scale-[1.02] object-cover object-center"
            src={videoReady ? videoUrl : undefined}
            muted
            loop
            playsInline
            preload="none"
            width={1920}
            height={1080}
            aria-hidden
          />
        </motion.div>
        <div className="hero-overlay absolute inset-0" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_70%,rgba(0,150,255,0.12),transparent_50%)]" />

        <Container className="relative z-10 w-full pb-11 sm:pb-14 lg:pb-16">
          <motion.div className="eyebrow-row mb-4" {...reveal(0.08)}>
            <span className="rule" />
            <p className="kicker !text-white/90">{kicker}</p>
          </motion.div>

          <motion.h1
            className="max-w-none text-[clamp(1.85rem,4.2vw,3.15rem)] font-semibold tracking-[-0.035em] leading-[1.08] whitespace-nowrap uppercase !text-white"
            {...reveal(0.18)}
          >
            {title}
          </motion.h1>

          <motion.p
            className="mt-5 max-w-[min(44rem,100%)] text-[1.125rem] leading-[1.5] font-normal !text-white/92 lg:max-w-none lg:whitespace-nowrap"
            {...reveal(0.3)}
          >
            {subtitle}
          </motion.p>

          <motion.div className="mt-9" {...reveal(0.42)}>
            <Button
              href={ctaHref}
              variant="accent"
              size="lg"
              arrow
            >
              {cta}
              <span className="sr-only"> about Trident Energy solutions</span>
            </Button>
          </motion.div>
        </Container>

        <motion.button
          type="button"
          onClick={() => {
            setVideoReady(true);
            setPlaying((v) => !v);
          }}
          className="absolute right-4 bottom-5 z-10 flex size-11 items-center justify-center rounded-full bg-accent text-[#0a1628] shadow-[0_4px_14px_rgba(21,190,64,0.35)] transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105 hover:shadow-[0_8px_20px_rgba(21,190,64,0.4)] sm:right-8 sm:bottom-8 sm:size-12"
          aria-label={playing ? "Pause video" : "Play video"}
          initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.55, ease }}
        >
          {playing && videoReady ? (
            <Pause className="size-4 fill-current" />
          ) : (
            <Play className="size-4 fill-current pl-0.5" />
          )}
        </motion.button>
      </div>
    </section>
  );
}
