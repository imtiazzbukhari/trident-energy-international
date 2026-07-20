import Link from "next/link";
import {
  ArrowRight,
  BatteryCharging,
  Satellite,
  SunMedium,
  Zap,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { featureCards } from "@/data/sitemap";
import { cn } from "@/lib/cn";

const icons = {
  ups: Zap,
  battery: BatteryCharging,
  telecom: Satellite,
  solar: SunMedium,
} as const;

export function FeatureCards() {
  return (
    <section className="band bg-light">
      <Container>
        <div className="grid lg:grid-cols-4">
          {featureCards.map((card, i) => {
            const Icon = icons[card.icon];
            return (
              <div
                key={card.href}
                className={cn(
                  "border-b border-border py-10 lg:border-b-0 lg:px-10 lg:py-4",
                  i > 0 && "lg:border-l lg:border-border",
                  i === 0 && "lg:pl-0",
                  i === featureCards.length - 1 && "lg:pr-0"
                )}
              >
                <Icon className="mb-7 size-9 text-secondary" strokeWidth={1.15} />
                <h3 className="text-[1.25rem] font-bold leading-snug text-primary">
                  {card.title}
                </h3>
                <p className="mt-3 max-w-[16rem] text-[0.9375rem] leading-relaxed text-muted">
                  {card.description}
                </p>
                <Link
                  href={card.href}
                  className="mt-7 inline-flex items-center gap-2 text-[0.875rem] font-semibold text-secondary transition-transform duration-200 ease-out hover:translate-x-1.5 hover:underline"
                >
                  {card.linkLabel}
                  <ArrowRight className="size-3.5" strokeWidth={2.25} />
                </Link>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
