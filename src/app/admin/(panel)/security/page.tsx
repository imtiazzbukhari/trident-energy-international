"use client";

import { useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { Field, TextInput } from "@/components/admin/Field";
import { adminFetch } from "@/components/admin/useAdminApi";
import { useToast } from "@/components/admin/Toast";

export default function SecurityPage() {
  const { notify } = useToast();
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [otp, setOtp] = useState("");
  const [qr, setQr] = useState("");
  const [secret, setSecret] = useState("");
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);

  useEffect(() => {
    void adminFetch<{ user?: { twoFactorEnabled?: boolean } }>("/api/admin/auth/me").then(
      (res) => {
        setTwoFactorEnabled(Boolean(res.user?.twoFactorEnabled));
      }
    ).catch(() => undefined);
  }, []);

  return (
    <AdminShell
      title="Security"
      description="Password policy, session controls, 2FA, and account safety."
    >
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="admin-card p-5">
          <h2 className="text-lg font-semibold">Change password</h2>
          <p className="mt-1 text-sm text-slate-500">
            Minimum 10 chars with upper, lower, number, and special character.
          </p>
          <div className="mt-4 space-y-3">
            <Field label="New password">
              <TextInput
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </Field>
            <Field label="Confirm password">
              <TextInput
                type="password"
                value={passwordConfirm}
                onChange={(e) => setPasswordConfirm(e.target.value)}
              />
            </Field>
            <button
              type="button"
              className="admin-btn admin-btn-primary"
              onClick={async () => {
                if (password !== passwordConfirm) {
                  notify("error", "Passwords do not match");
                  return;
                }
                try {
                  await adminFetch("/api/admin/users", {
                    method: "PATCH",
                    body: JSON.stringify({ password }),
                  });
                  notify("success", "Password updated");
                  setPassword("");
                  setPasswordConfirm("");
                } catch (e) {
                  notify("error", "Update failed", e instanceof Error ? e.message : "");
                }
              }}
            >
              Update password
            </button>
          </div>
        </div>

        <div className="admin-card p-5">
          <h2 className="text-lg font-semibold">Two-factor authentication (TOTP)</h2>
          <p className="mt-1 text-sm text-slate-500">
            Status:{" "}
            <strong className={twoFactorEnabled ? "text-emerald-700" : "text-slate-700"}>
              {twoFactorEnabled ? "Enabled" : "Disabled"}
            </strong>
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              className="admin-btn admin-btn-primary"
              onClick={async () => {
                try {
                  const res = await adminFetch<{
                    qrDataUrl: string;
                    secret: string;
                  }>("/api/admin/auth/2fa", {
                    method: "POST",
                    body: JSON.stringify({ action: "setup" }),
                  });
                  setQr(res.qrDataUrl);
                  setSecret(res.secret);
                  notify("success", "Scan the QR code, then verify");
                } catch (e) {
                  notify("error", "Setup failed", e instanceof Error ? e.message : "");
                }
              }}
            >
              Setup 2FA
            </button>
            {twoFactorEnabled ? (
              <button
                type="button"
                className="admin-btn admin-btn-danger"
                onClick={async () => {
                  if (!window.confirm("Disable 2FA for your account?")) return;
                  try {
                    await adminFetch("/api/admin/auth/2fa", {
                      method: "POST",
                      body: JSON.stringify({ action: "disable" }),
                    });
                    setTwoFactorEnabled(false);
                    setQr("");
                    setSecret("");
                    notify("success", "2FA disabled");
                  } catch (e) {
                    notify("error", "Failed", e instanceof Error ? e.message : "");
                  }
                }}
              >
                Disable 2FA
              </button>
            ) : null}
          </div>
          {qr ? (
            <div className="mt-4 space-y-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={qr} alt="2FA QR code" className="mx-auto size-44 rounded-lg border" />
              <p className="break-all text-center text-xs text-slate-500">Secret: {secret}</p>
              <Field label="Enter code from authenticator to enable">
                <TextInput value={otp} onChange={(e) => setOtp(e.target.value)} placeholder="123456" />
              </Field>
              <button
                type="button"
                className="admin-btn admin-btn-primary"
                onClick={async () => {
                  try {
                    await adminFetch("/api/admin/auth/2fa", {
                      method: "POST",
                      body: JSON.stringify({ action: "verify", otp }),
                    });
                    setTwoFactorEnabled(true);
                    setQr("");
                    setOtp("");
                    notify("success", "2FA enabled");
                  } catch (e) {
                    notify("error", "Invalid code", e instanceof Error ? e.message : "");
                  }
                }}
              >
                Verify & enable
              </button>
            </div>
          ) : null}
        </div>

        <div className="admin-card space-y-3 p-5 text-sm text-slate-600 lg:col-span-2">
          <h2 className="text-lg font-semibold text-slate-900">Hardening checklist</h2>
          <p>✓ bcrypt password hashing</p>
          <p>✓ Rate-limited login</p>
          <p>✓ HttpOnly session cookies</p>
          <p>✓ CSRF / origin checks on mutating APIs</p>
          <p>✓ XSS-safe form sanitization</p>
          <p>✓ Optional TOTP 2FA with QR enrollment</p>
          <p>✓ Login history + IP logging</p>
          <p>✓ Forgot / reset password via SMTP</p>
          <p>✓ Role-based permissions</p>
          <p className="pt-2 text-xs text-slate-500">
            Set `ADMIN_SESSION_SECRET` (or `JWT_SECRET`) in production. Enable SMTP for password-reset emails.
          </p>
        </div>
      </div>
    </AdminShell>
  );
}
