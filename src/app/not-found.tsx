import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="relative mt-16 flex min-h-[70svh] items-center bg-dark lg:mt-[4.25rem]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_30%,rgba(0,150,255,0.16),transparent_55%),radial-gradient(ellipse_at_80%_70%,rgba(21,190,64,0.12),transparent_50%)]" />
      <Container className="relative z-10 py-20">
        <p className="kicker !text-white/70">404</p>
        <h1 className="mt-4 max-w-[18ch] text-[clamp(2rem,4.5vw,3.25rem)] font-semibold tracking-[-0.035em] leading-[1.08] uppercase !text-white">
          Page not found
        </h1>
        <p className="mt-5 max-w-[32rem] text-[1.0625rem] leading-relaxed text-white/80">
          The page you requested is unavailable or may have moved. Return home
          or explore our critical power solutions.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/" variant="accent" size="lg" arrow>
            Back to home
          </Button>
          <Button href="/contact" variant="outline" size="lg">
            Contact us
          </Button>
        </div>
      </Container>
    </section>
  );
}
