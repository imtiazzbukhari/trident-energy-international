"use client";

import { FormEvent, Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import "@/components/admin/admin.css";

function LoginForm() {
  const router = useRouter();
  const search = useSearchParams();
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [require2fa, setRequire2fa] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username,
          password,
          ...(require2fa || otp ? { otp } : {}),
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        if (json.require2fa) {
          setRequire2fa(true);
          setError(json.error || "Enter your 2FA code.");
          return;
        }
        throw new Error(json.error || "Login failed");
      }
      router.replace(search.get("next") || "/admin");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-shell flex min-h-svh items-center justify-center bg-[linear-gradient(145deg,#001434_0%,#012a5c_55%,#003d7a_100%)] px-4 py-10">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white p-7 shadow-2xl sm:p-8">
        <p className="text-[0.7rem] font-bold tracking-[0.16em] text-slate-500 uppercase">
          Trident Energy
        </p>
        <h1 className="mt-2 text-2xl font-semibold text-slate-900">
          Admin sign in
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Manage website content, media, SEO, and settings.
        </p>

        <form onSubmit={onSubmit} className="mt-7 space-y-4">
          <div>
            <label className="admin-label" htmlFor="username">
              Username
            </label>
            <input
              id="username"
              className="admin-input"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              required
            />
          </div>
          <div>
            <label className="admin-label" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              type="password"
              className="admin-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </div>

          {require2fa ? (
            <div>
              <label className="admin-label" htmlFor="otp">
                Authenticator code
              </label>
              <input
                id="otp"
                className="admin-input"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                inputMode="numeric"
                autoComplete="one-time-code"
                placeholder="6-digit code"
                required
              />
            </div>
          ) : null}

          {error ? (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            className="admin-btn admin-btn-primary w-full"
            disabled={loading}
          >
            {loading ? "Signing in…" : require2fa ? "Verify & sign in" : "Sign in"}
          </button>

          <p className="text-center text-xs text-slate-500">
            <Link href="/admin/forgot-password" className="text-sky-700 hover:underline">
              Forgot password?
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-svh items-center justify-center text-sm text-slate-500">
          Loading…
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
