"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="relative mt-16 flex min-h-[70svh] items-center bg-light lg:mt-[4.25rem]">
      <Container className="py-20">
        <p className="kicker text-muted">500</p>
        <h1 className="mt-4 max-w-[18ch] section-title">
          Something went wrong
        </h1>
        <p className="section-copy max-w-[32rem]">
          An unexpected error occurred while loading this page. You can try
          again, or return to the homepage.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button type="button" variant="accent" size="lg" arrow onClick={reset}>
            Try again
          </Button>
          <Button href="/" variant="ghost" size="lg">
            Back to home
          </Button>
        </div>
      </Container>
    </section>
  );
}
