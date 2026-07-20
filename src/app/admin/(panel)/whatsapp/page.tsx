"use client";

import { useEffect, useState } from "react";
import type { WhatsAppConfig, WhatsAppDepartment } from "@/cms/types";
import { AdminShell } from "@/components/admin/AdminShell";
import { Field, Select, TextArea, TextInput } from "@/components/admin/Field";
import { adminFetch } from "@/components/admin/useAdminApi";
import { useToast } from "@/components/admin/Toast";

export default function WhatsAppAdminPage() {
  const [data, setData] = useState<WhatsAppConfig | null>(null);
  const [saving, setSaving] = useState(false);
  const { notify } = useToast();

  useEffect(() => {
    void adminFetch<{ data: WhatsAppConfig }>("/api/admin/singleton/whatsapp").then(
      (res) => setData(res.data)
    );
  }, []);

  if (!data) {
    return (
      <AdminShell title="WhatsApp Management" description="Loading…">
        <p className="text-sm text-slate-500">Loading…</p>
      </AdminShell>
    );
  }

  const updateDept = (id: string, patch: Partial<WhatsAppDepartment>) => {
    setData({
      ...data,
      departments: data.departments.map((d) =>
        d.id === id ? { ...d, ...patch } : d
      ),
    });
  };

  return (
    <AdminShell
      title="WhatsApp Management"
      description="Configure the floating WhatsApp button, departments, visibility, and auto-message templates."
      actions={
        <button
          type="button"
          className="admin-btn admin-btn-primary"
          disabled={saving}
          onClick={async () => {
            setSaving(true);
            try {
              const res = await adminFetch<{ data: WhatsAppConfig }>(
                "/api/admin/singleton/whatsapp",
                { method: "PUT", body: JSON.stringify({ data }) }
              );
              setData(res.data);
              notify("success", "WhatsApp settings saved");
            } catch (e) {
              notify("error", e instanceof Error ? e.message : "Save failed");
            } finally {
              setSaving(false);
            }
          }}
        >
          {saving ? "Saving…" : "Save Settings"}
        </button>
      }
    >
      <div className="space-y-5">
        <div className="admin-card space-y-4 p-5 sm:p-6">
          <label className="inline-flex items-center gap-2 text-sm font-medium">
            <input
              type="checkbox"
              checked={data.enabled}
              onChange={(e) => setData({ ...data, enabled: e.target.checked })}
            />
            Enable WhatsApp
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Country Code">
              <TextInput
                value={data.countryCode}
                onChange={(e) =>
                  setData({ ...data, countryCode: e.target.value.replace(/\D/g, "") })
                }
              />
            </Field>
            <Field label="Business Number">
              <TextInput
                value={data.businessNumber}
                onChange={(e) =>
                  setData({
                    ...data,
                    businessNumber: e.target.value.replace(/\D/g, ""),
                  })
                }
              />
            </Field>
            <Field label="Default Greeting" className="sm:col-span-2">
              <TextArea
                rows={2}
                value={data.defaultGreeting}
                onChange={(e) =>
                  setData({ ...data, defaultGreeting: e.target.value })
                }
              />
            </Field>
            <Field label="Offline Message" className="sm:col-span-2">
              <TextArea
                rows={2}
                value={data.offlineMessage}
                onChange={(e) =>
                  setData({ ...data, offlineMessage: e.target.value })
                }
              />
            </Field>
            <Field label="Working Hours" className="sm:col-span-2">
              <TextInput
                value={data.workingHours}
                onChange={(e) =>
                  setData({ ...data, workingHours: e.target.value })
                }
              />
            </Field>
          </div>
        </div>

        <div className="admin-card space-y-4 p-5 sm:p-6">
          <h2 className="text-base font-semibold">Floating Button</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="inline-flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={data.showOnDesktop}
                onChange={(e) =>
                  setData({ ...data, showOnDesktop: e.target.checked })
                }
              />
              Show on Desktop
            </label>
            <label className="inline-flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={data.showOnMobile}
                onChange={(e) =>
                  setData({ ...data, showOnMobile: e.target.checked })
                }
              />
              Show on Mobile
            </label>
            <Field label="Position">
              <Select
                value={data.position}
                onChange={(e) =>
                  setData({
                    ...data,
                    position: e.target.value as WhatsAppConfig["position"],
                  })
                }
              >
                <option value="right">Right</option>
                <option value="left">Left</option>
              </Select>
            </Field>
            <Field label="Button Style">
              <Select
                value={data.buttonStyle}
                onChange={(e) =>
                  setData({
                    ...data,
                    buttonStyle: e.target.value as WhatsAppConfig["buttonStyle"],
                  })
                }
              >
                <option value="solid">Solid</option>
                <option value="outline">Outline</option>
                <option value="minimal">Minimal</option>
              </Select>
            </Field>
            <Field label="CTA Text">
              <TextInput
                value={data.ctaText}
                onChange={(e) => setData({ ...data, ctaText: e.target.value })}
              />
            </Field>
            <Field label="Custom Icon URL">
              <TextInput
                value={data.customIconUrl}
                onChange={(e) =>
                  setData({ ...data, customIconUrl: e.target.value })
                }
              />
            </Field>
            <Field label="Page Visibility" className="sm:col-span-2">
              <Select
                value={data.visibility}
                onChange={(e) =>
                  setData({
                    ...data,
                    visibility: e.target.value as WhatsAppConfig["visibility"],
                  })
                }
              >
                <option value="entire">Entire Website</option>
                <option value="homepage">Homepage Only</option>
                <option value="contact">Contact Page</option>
                <option value="products">Product Pages</option>
                <option value="solutions">Solution Pages</option>
              </Select>
            </Field>
          </div>
        </div>

        <div className="admin-card space-y-4 p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold">Departments</h2>
            <button
              type="button"
              className="admin-btn admin-btn-ghost !px-2 !py-1 text-xs"
              onClick={() =>
                setData({
                  ...data,
                  departments: [
                    ...data.departments,
                    {
                      id: `dept-${crypto.randomUUID().slice(0, 8)}`,
                      name: "New department",
                      number: "",
                      enabled: true,
                      greeting: "",
                    },
                  ],
                })
              }
            >
              Add department
            </button>
          </div>
          <div className="space-y-4">
            {data.departments.map((dept) => (
              <div
                key={dept.id}
                className="grid gap-3 rounded-lg border border-slate-200 p-4 sm:grid-cols-2"
              >
                <Field label="Name">
                  <TextInput
                    value={dept.name}
                    onChange={(e) => updateDept(dept.id, { name: e.target.value })}
                  />
                </Field>
                <Field label="Number (optional override)">
                  <TextInput
                    value={dept.number}
                    onChange={(e) =>
                      updateDept(dept.id, {
                        number: e.target.value.replace(/\D/g, ""),
                      })
                    }
                  />
                </Field>
                <Field label="Greeting / auto message" className="sm:col-span-2">
                  <TextInput
                    value={dept.greeting}
                    onChange={(e) =>
                      updateDept(dept.id, { greeting: e.target.value })
                    }
                  />
                </Field>
                <label className="inline-flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={dept.enabled}
                    onChange={(e) =>
                      updateDept(dept.id, { enabled: e.target.checked })
                    }
                  />
                  Enabled
                </label>
                <button
                  type="button"
                  className="admin-btn admin-btn-ghost !px-2 !py-1 text-xs text-red-600"
                  onClick={() =>
                    setData({
                      ...data,
                      departments: data.departments.filter((d) => d.id !== dept.id),
                    })
                  }
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="admin-card space-y-3 p-5 sm:p-6">
          <h2 className="text-base font-semibold">Auto Message Examples</h2>
          <TextArea
            rows={6}
            value={data.autoMessages.join("\n")}
            onChange={(e) =>
              setData({
                ...data,
                autoMessages: e.target.value
                  .split("\n")
                  .map((l) => l.trim())
                  .filter(Boolean),
              })
            }
          />
          <p className="text-xs text-slate-500">One message per line.</p>
        </div>
      </div>
    </AdminShell>
  );
}
