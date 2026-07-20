"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { useLocale } from "@/i18n/LocaleProvider";
import { cn } from "@/lib/cn";

type Status = "idle" | "loading" | "success" | "error";

const initial = {
  name: "",
  email: "",
  company: "",
  phone: "",
  subject: "",
  message: "",
  website: "",
};

export function ContactForm() {
  const { t } = useLocale();
  const formId = useId();
  const fileRef = useRef<HTMLInputElement>(null);
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<Partial<typeof initial>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [fileName, setFileName] = useState("");

  const validate = () => {
    const next: Partial<typeof initial> = {};
    if (!values.name.trim()) next.name = t.form.errors.name;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = t.form.errors.email;
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      next.message = t.form.errors.message;
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!validate()) return;

    setStatus("loading");
    try {
      const body = new FormData();
      Object.entries(values).forEach(([key, value]) => body.append(key, value));
      const file = fileRef.current?.files?.[0];
      if (file) body.append("attachment", file);

      const siteKey = document
        .querySelector('meta[name="trident-recaptcha-site-key"]')
        ?.getAttribute("content");
      if (siteKey && typeof window !== "undefined") {
        const grecaptcha = (
          window as unknown as {
            grecaptcha?: {
              ready: (cb: () => void) => void;
              execute: (key: string, opts: { action: string }) => Promise<string>;
            };
          }
        ).grecaptcha;
        if (grecaptcha) {
          const token = await new Promise<string>((resolve, reject) => {
            grecaptcha.ready(() => {
              grecaptcha
                .execute(siteKey, { action: "contact" })
                .then(resolve)
                .catch(reject);
            });
          });
          body.append("recaptchaToken", token);
        }
      }

      const res = await fetch("/api/contact", {
        method: "POST",
        body,
        headers: {
          "x-trident-csrf": "1",
        },
      });

      if (!res.ok) throw new Error("failed");
      setStatus("success");
      setValues(initial);
      setFileName("");
      if (fileRef.current) fileRef.current.value = "";
    } catch {
      setStatus("error");
    }
  };

  const field = (
    name: keyof typeof initial,
    label: string,
    opts?: { type?: string; rows?: number; required?: boolean }
  ) => {
    const id = `${formId}-${name}`;
    const err = errors[name];
    const common = {
      id,
      name,
      value: values[name],
      onChange: (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
      ) => {
        setValues((v) => ({ ...v, [name]: e.target.value }));
        if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
        if (status === "error" || status === "success") setStatus("idle");
      },
      className: cn(
        "w-full rounded-[var(--radius)] border bg-white px-4 py-3 text-[0.9375rem] text-primary outline-none transition-[border-color,box-shadow] duration-300",
        "placeholder:text-muted/60 focus:border-secondary focus:shadow-[0_0_0_3px_rgba(0,150,255,0.12)]",
        err ? "border-[#d14343]" : "border-[#e5e5e5]"
      ),
      "aria-invalid": Boolean(err) || undefined,
      "aria-describedby": err ? `${id}-error` : undefined,
      required: opts?.required,
    };

    return (
      <div className="min-w-0">
        <label
          htmlFor={id}
          className="mb-2 block text-[0.8125rem] font-semibold tracking-[-0.01em] text-primary"
        >
          {label}
          {opts?.required ? (
            <span className="text-secondary" aria-hidden>
              {" "}
              *
            </span>
          ) : null}
        </label>
        {opts?.rows ? (
          <textarea {...common} rows={opts.rows} />
        ) : (
          <input {...common} type={opts?.type ?? "text"} autoComplete="on" />
        )}
        {err ? (
          <p id={`${id}-error`} className="mt-1.5 text-[0.8125rem] text-[#d14343]">
            {err}
          </p>
        ) : null}
      </div>
    );
  };

  return (
    <section
      className="border-t border-[#e8e8e8] bg-light/60 py-[clamp(4rem,7vw,6rem)]"
      data-reveal
      aria-labelledby={`${formId}-heading`}
    >
      <Container>
        <div className="mb-10 max-w-[36rem]">
          <div className="eyebrow-row">
            <span className="rule" />
            <p className="kicker text-muted">{t.form.kicker}</p>
          </div>
          <h2 id={`${formId}-heading`} className="section-title">
            {t.form.title}
          </h2>
          <p className="section-copy">{t.form.body}</p>
        </div>

        <form
          onSubmit={onSubmit}
          noValidate
          className="relative mx-auto max-w-[48rem] rounded-[var(--radius)] border border-[#e8e8e8] bg-white p-6 shadow-[0_1px_2px_rgba(0,20,52,0.04)] sm:p-8 lg:p-10"
        >
          {/* Honeypot - leave empty */}
          <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
            <label htmlFor={`${formId}-website`}>Website</label>
            <input
              id={`${formId}-website`}
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={values.website}
              onChange={(e) =>
                setValues((v) => ({ ...v, website: e.target.value }))
              }
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {field("name", t.form.fields.name, { required: true })}
            {field("email", t.form.fields.email, {
              type: "email",
              required: true,
            })}
            {field("company", t.form.fields.company)}
            {field("phone", t.form.fields.phone, { type: "tel" })}
          </div>

          <div className="mt-5">
            {field("subject", t.form.fields.subject)}
          </div>
          <div className="mt-5">
            {field("message", t.form.fields.message, {
              rows: 5,
              required: true,
            })}
          </div>

          <div className="mt-5">
            <label
              htmlFor={`${formId}-file`}
              className="mb-2 block text-[0.8125rem] font-semibold tracking-[-0.01em] text-primary"
            >
              {t.form.fields.file}
            </label>
            <input
              ref={fileRef}
              id={`${formId}-file`}
              name="attachment"
              type="file"
              accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.xlsx"
              onChange={(e) =>
                setFileName(e.target.files?.[0]?.name ?? "")
              }
              className="block w-full text-[0.875rem] text-muted file:mr-4 file:rounded-full file:border-0 file:bg-light file:px-4 file:py-2 file:text-[0.8125rem] file:font-semibold file:text-primary hover:file:bg-[#ececec]"
            />
            {fileName ? (
              <p className="mt-2 text-[0.8125rem] text-muted">{fileName}</p>
            ) : (
              <p className="mt-2 text-[0.8125rem] text-muted">{t.form.fileHint}</p>
            )}
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[28rem] text-[0.8125rem] leading-relaxed text-muted">
              {t.form.privacy}
            </p>
            <Button
              type="submit"
              variant="accent"
              size="lg"
              arrow
              loading={status === "loading"}
              disabled={status === "loading"}
            >
              {status === "loading" ? t.form.sending : t.form.submit}
            </Button>
          </div>

          <div className="mt-5 min-h-[1.5rem]" aria-live="polite">
            {status === "success" ? (
              <p className="text-[0.9375rem] font-medium text-[#0f7a2e]">
                {t.form.success}
              </p>
            ) : null}
            {status === "error" ? (
              <p className="text-[0.9375rem] font-medium text-[#d14343]">
                {t.form.error}
              </p>
            ) : null}
          </div>
        </form>
      </Container>
    </section>
  );
}
