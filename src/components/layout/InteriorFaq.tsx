"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/cn";

export type InteriorFaqItem = {
  question: string;
  answer: string;
};

export function InteriorFaq({
  title = "Frequently asked questions",
  intro,
  items,
}: {
  title?: string;
  intro?: string;
  items: InteriorFaqItem[];
}) {
  const [open, setOpen] = useState<number | null>(0);

  if (!items.length) return null;

  return (
    <section className="border-t border-[#e8eef5] bg-white py-[clamp(4rem,7.5vw,6.5rem)]">
      <Container>
        <FadeIn>
          <div className="mb-10 max-w-3xl lg:mb-12">
            <h2 className="section-title">{title}</h2>
            {intro ? (
              <p className="section-copy mt-4 max-w-2xl">{intro}</p>
            ) : null}
          </div>
        </FadeIn>
        <div className="mx-auto max-w-3xl divide-y divide-[#E8EEF5] border-y border-[#E8EEF5]">
          {items.map((item, index) => {
            const isOpen = open === index;
            return (
              <FadeIn key={item.question} delay={0.03 * index}>
                <div>
                  <button
                    type="button"
                    className="flex w-full items-start justify-between gap-4 py-5 text-left sm:py-6"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : index)}
                  >
                    <span className="text-[1.0625rem] font-semibold tracking-[-0.02em] text-primary sm:text-[1.125rem]">
                      {item.question}
                    </span>
                    <span
                      className={cn(
                        "mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-[#E8EEF5] text-primary transition-colors",
                        isOpen && "border-secondary/40 text-secondary"
                      )}
                    >
                      {isOpen ? (
                        <Minus className="size-3.5" strokeWidth={2.25} />
                      ) : (
                        <Plus className="size-3.5" strokeWidth={2.25} />
                      )}
                    </span>
                  </button>
                  <div
                    className={cn(
                      "grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-5 pr-12 text-[0.975rem] leading-[1.7] text-muted sm:pb-6">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
