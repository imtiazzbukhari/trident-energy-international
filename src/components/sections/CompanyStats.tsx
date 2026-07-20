"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { useLocale } from "@/i18n/LocaleProvider";

gsap.registerPlugin(ScrollTrigger);

type Metric = {
  label: string;
  value: number;
  prefix?: string;
  unit?: string;
  change: string;
  decimals?: number;
  empty?: boolean;
};

const states: { metrics: Metric[] }[] = [
  {
    metrics: [
      { label: "Orders", value: 482, prefix: "$", unit: "million", change: "+14%" },
      { label: "Revenues", value: 456, prefix: "$", unit: "million", change: "+11%" },
      { label: "Income from Operations", value: 68, prefix: "$", unit: "million", change: "+18%" },
      { label: "Operational EBITA", value: 74, prefix: "$", unit: "million", change: "+16%" },
    ],
  },
  {
    metrics: [
      { label: "Basic EPS", value: 2.48, prefix: "$", change: "+12%", decimals: 2 },
      {
        label: "Cash Flow from Operating Activities",
        value: 91,
        prefix: "$",
        unit: "million",
        change: "+9%",
      },
      {
        label: "Return on Capital Employed",
        value: 18.4,
        unit: "%",
        change: "+1.2 pts",
        decimals: 1,
      },
      { label: "", value: 0, change: "", empty: true },
    ],
  },
];

function fmt(m: Metric, n: number) {
  const d = m.decimals ?? 0;
  return `${m.prefix ?? ""}${d ? n.toFixed(d) : Math.round(n)}`;
}

export function CompanyStats() {
  const { t } = useLocale();
  const sectionRef = useRef<HTMLElement>(null);
  const panels = useRef<(HTMLDivElement | null)[]>([]);
  const values = useRef<(HTMLSpanElement | null)[][]>([[], []]);
  const bars = useRef<(HTMLElement | null)[][]>([[], []]);
  const metricLabels = t.stats.metrics as Record<string, string>;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    let dead = false;
    let tl: gsap.core.Timeline | null = null;

    const reset = (i: number) => {
      bars.current[i]?.forEach((b) => b && gsap.set(b, { scaleX: 0 }));
      states[i].metrics.forEach((m, j) => {
        const el = values.current[i]?.[j];
        if (el && !m.empty) el.textContent = fmt(m, 0);
      });
    };

    const run = (i: number) => {
      if (dead) return;
      states.forEach((_, n) => {
        gsap.set(panels.current[n], { autoAlpha: n === i ? 1 : 0 });
      });
      reset(i);

      tl = gsap.timeline({
        onComplete: () => {
          if (dead) return;
          const next = (i + 1) % states.length;
          reset(next);
          gsap
            .timeline({ onComplete: () => run(next) })
            .to(panels.current[i], { autoAlpha: 0, duration: 0.45, ease: "power2.inOut" }, 0)
            .fromTo(
              panels.current[next],
              { autoAlpha: 0 },
              { autoAlpha: 1, duration: 0.45, ease: "power2.inOut" },
              0
            );
        },
      });

      const activeBars = (bars.current[i] ?? []).filter(Boolean);
      tl.fromTo(
        activeBars,
        { scaleX: 0 },
        { scaleX: 1, duration: 5.8, ease: "power1.inOut", stagger: 0.08 },
        0
      );

      states[i].metrics.forEach((m, j) => {
        const el = values.current[i]?.[j];
        if (!el || m.empty) return;
        const obj = { v: 0 };
        tl!.to(
          obj,
          {
            v: m.value,
            duration: 1.45,
            ease: "power3.out",
            onUpdate: () => {
              el.textContent = fmt(m, obj.v);
            },
          },
          0.08 + j * 0.06
        );
      });

      tl.to({}, { duration: 1.15 });
    };

    states.forEach((_, i) => {
      reset(i);
      gsap.set(panels.current[i], { autoAlpha: i === 0 ? 1 : 0 });
    });

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: "top 75%",
        once: true,
        onEnter: () => run(0),
      });
    }, section);

    return () => {
      dead = true;
      tl?.kill();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-white pt-12 pb-14 sm:pt-14 sm:pb-[4.25rem]"
      data-reveal
    >
      <Container>
        <div className="grid items-start gap-14 lg:grid-cols-[minmax(0,38%)_minmax(0,62%)] lg:gap-16 xl:gap-24">
          <div>
            <div className="eyebrow-row">
              <span className="rule" />
              <p className="kicker text-muted">{t.stats.kicker}</p>
            </div>
            <h2 className="section-title max-w-[30rem]">{t.stats.title}</h2>
            <p className="section-copy mt-6 max-w-[26rem]">{t.stats.body}</p>
            <div className="mt-10">
              <Button href="/insights/results" variant="secondary" arrow size="lg">
                {t.stats.cta}
              </Button>
            </div>
          </div>

          <div>
            <div className="flex items-end justify-between gap-4 border-b border-[#e8e8e8] pb-6">
              <div>
                <h3 className="text-[clamp(2rem,3vw,2.65rem)] font-semibold tracking-[-0.035em] leading-none text-primary">
                  {t.stats.quarter}
                </h3>
                <p className="mt-2 text-[0.875rem] tracking-[0.01em] text-muted">
                  {t.stats.financialResults}
                </p>
              </div>
              <span className="rule mb-1.5 hidden !w-14 sm:block" />
            </div>

            <div className="relative mt-9 grid">
              {states.map((state, si) => (
                <div
                  key={si}
                  ref={(el) => {
                    panels.current[si] = el;
                  }}
                  className="col-start-1 row-start-1"
                >
                  <div className="grid sm:grid-cols-2 sm:gap-x-16">
                    {state.metrics.map((m, mi) => (
                      <div
                        key={`${si}-${mi}`}
                        className={
                          mi < 2
                            ? "border-b border-[#eeeeee] pb-9"
                            : "pt-9"
                        }
                      >
                        {m.empty ? (
                          <div className="min-h-[7.5rem]" />
                        ) : (
                          <>
                            <p className="min-h-[2.75rem] text-[0.75rem] font-semibold leading-snug tracking-[0.06em] text-muted uppercase">
                              {metricLabels[m.label] ?? m.label}
                            </p>
                            <div className="mt-2 flex items-baseline gap-2.5">
                              <span
                                ref={(el) => {
                                  if (!values.current[si]) values.current[si] = [];
                                  values.current[si][mi] = el;
                                }}
                                className="text-[clamp(2.75rem,4.2vw,3.75rem)] font-semibold tracking-[-0.05em] leading-none text-primary tabular-nums"
                              >
                                {fmt(m, 0)}
                              </span>
                              {m.unit ? (
                                <span className="pb-1 text-[0.875rem] font-medium tracking-[0.01em] text-muted">
                                  {metricLabels[m.unit] ?? m.unit}
                                </span>
                              ) : null}
                            </div>
                            <p className="mt-2.5 text-[0.875rem] font-semibold tracking-[-0.01em] text-accent">
                              {m.change}
                            </p>
                            {mi < 2 ? (
                              <div className="meter mt-6 max-w-[90%]">
                                <i
                                  ref={(el) => {
                                    if (!bars.current[si]) bars.current[si] = [];
                                    bars.current[si][mi] = el;
                                  }}
                                  style={{ transform: "scaleX(0)" }}
                                />
                              </div>
                            ) : null}
                          </>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-12 max-w-lg text-[0.75rem] leading-relaxed tracking-[0.01em] text-muted/70">
              {t.stats.disclaimer}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
