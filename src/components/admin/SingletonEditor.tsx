"use client";

import { AdminShell } from "./AdminShell";
import { Field, TextArea, TextInput, Select } from "./Field";
import { useSingleton } from "./useAdminApi";

type FieldDef = {
  key: string;
  label: string;
  type?: "text" | "textarea" | "url" | "checkbox" | "select";
  options?: { label: string; value: string }[];
  hint?: string;
  span?: 1 | 2;
};

export function SingletonEditor({
  singletonKey,
  title,
  description,
  fields,
}: {
  singletonKey: string;
  title: string;
  description: string;
  fields: FieldDef[];
}) {
  const { data, setData, loading, saving, error, message, save } =
    useSingleton<Record<string, unknown>>(singletonKey);

  if (loading || !data) {
    return (
      <AdminShell title={title} description={description}>
        <p className="text-sm text-slate-500">Loading…</p>
      </AdminShell>
    );
  }

  return (
    <AdminShell
      title={title}
      description={description}
      actions={
        <button
          type="button"
          className="admin-btn admin-btn-primary"
          disabled={saving}
          onClick={() => save(data)}
        >
          {saving ? "Saving…" : "Save changes"}
        </button>
      }
    >
      {message ? (
        <p className="mb-4 rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
          {message}
        </p>
      ) : null}
      {error ? (
        <p className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
      ) : null}

      <div className="admin-card p-5 sm:p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          {fields.map((field) => {
            const value = data[field.key];
            return (
              <Field
                key={field.key}
                label={field.label}
                hint={field.hint}
                className={field.span === 2 ? "sm:col-span-2" : undefined}
              >
                {field.type === "textarea" ? (
                  <TextArea
                    value={String(value ?? "")}
                    onChange={(e) =>
                      setData({ ...data, [field.key]: e.target.value })
                    }
                  />
                ) : field.type === "checkbox" ? (
                  <label className="inline-flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={Boolean(value)}
                      onChange={(e) =>
                        setData({ ...data, [field.key]: e.target.checked })
                      }
                    />
                    Enabled
                  </label>
                ) : field.type === "select" ? (
                  <Select
                    value={String(value ?? "")}
                    onChange={(e) =>
                      setData({ ...data, [field.key]: e.target.value })
                    }
                  >
                    {(field.options || []).map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </Select>
                ) : (
                  <TextInput
                    type={field.type === "url" ? "url" : "text"}
                    value={String(value ?? "")}
                    onChange={(e) =>
                      setData({ ...data, [field.key]: e.target.value })
                    }
                  />
                )}
              </Field>
            );
          })}
        </div>
      </div>
    </AdminShell>
  );
}
