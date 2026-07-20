import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Offline",
  description: "You appear to be offline.",
  robots: { index: false, follow: false },
};

export default function OfflinePage() {
  return (
    <section className="relative mt-16 flex min-h-[70svh] items-center bg-light lg:mt-[4.25rem]">
      <Container className="py-20">
        <p className="kicker text-muted">Offline</p>
        <h1 className="mt-4 section-title max-w-[16ch]">
          You are offline
        </h1>
        <p className="section-copy max-w-[32rem]">
          Check your connection and try again. Cached pages may still be
          available once you reconnect.
        </p>
        <div className="mt-10">
          <Button href="/" variant="accent" size="lg" arrow>
            Back to home
          </Button>
        </div>
      </Container>
    </section>
  );
}
