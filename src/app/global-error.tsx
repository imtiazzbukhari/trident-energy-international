"use client";

import { useEffect } from "react";

export default function GlobalError({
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
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily:
            'Inter, "Helvetica Neue", Helvetica, Arial, sans-serif',
          background: "#001434",
          color: "#fff",
          minHeight: "100svh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "2rem",
        }}
      >
        <div style={{ maxWidth: "32rem" }}>
          <p
            style={{
              fontSize: "0.6875rem",
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              opacity: 0.7,
              margin: 0,
            }}
          >
            Critical error
          </p>
          <h1
            style={{
              margin: "1rem 0 0",
              fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
            }}
          >
            We could not recover this page
          </h1>
          <p style={{ marginTop: "1rem", opacity: 0.85, lineHeight: 1.6 }}>
            Please refresh and try again. If the problem continues, contact
            Trident Energy support.
          </p>
          <button
            type="button"
            onClick={reset}
            style={{
              marginTop: "2rem",
              border: 0,
              borderRadius: 999,
              background: "#15be40",
              color: "#0a1628",
              fontWeight: 600,
              padding: "0.85rem 1.5rem",
              cursor: "pointer",
            }}
          >
            Reload
          </button>
        </div>
      </body>
    </html>
  );
}
