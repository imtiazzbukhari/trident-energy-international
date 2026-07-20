"use client";

import { useMemo, useState } from "react";
import { Eye, Pencil, Plus, Trash2 } from "lucide-react";
import type { PublishStatus, SeoFields } from "@/cms/types";
import { emptySeo } from "@/cms/types";
import { AdminShell } from "./AdminShell";
import { Field, Select, TextInput } from "./Field";
import { MediaField } from "./MediaPicker";
import { RichTextEditor } from "./RichTextEditor";
import { SeoFieldsEditor } from "./SeoFieldsEditor";
import { useToast } from "./Toast";
import { useCollection } from "./useAdminApi";

type BaseItem = {
  id: string;
  title: string;
  slug: string;
  description: string;
  body: string;
  image: string;
  href?: string;
  status: PublishStatus;
  publishAt?: string;
  unpublishAt?: string;
  createdAt?: string;
  updatedAt?: string;
} & SeoFields &
  Record<string, unknown>;

type ExtraField = {
  key: string;
  label: string;
  type?: "text" | "textarea" | "media" | "rich";
  accept?: "image" | "pdf" | "video" | "any";
};

export function CollectionManager({
  collectionKey,
  title,
  description,
  extraFields = [],
}: {
  collectionKey: string;
  title: string;
  description: string;
  extraFields?: ExtraField[];
}) {
  const { items, loading, error, message, create, update, remove } =
    useCollection<BaseItem>(collectionKey);
  const { notify } = useToast();
  const [editing, setEditing] = useState<BaseItem | null>(null);
  const [creating, setCreating] = useState(false);
  const [busy, setBusy] = useState(false);
  const [formError, setFormError] = useState("");
  const [tab, setTab] = useState<"content" | "seo" | "workflow">("content");

  const blank = useMemo(() => {
    const base: BaseItem = {
      id: "",
      title: "",
      slug: "",
      description: "",
      body: "",
      image: "",
      href: "",
      status: "draft",
      publishAt: "",
      unpublishAt: "",
      ...emptySeo(),
    };
    for (const field of extraFields) base[field.key] = "";
    return base;
  }, [extraFields]);

  const openCreate = () => {
    setCreating(true);
    setEditing({ ...blank });
    setTab("content");
    setFormError("");
  };

  const openEdit = (item: BaseItem) => {
    setCreating(false);
    setEditing({ ...blank, ...item, ...emptySeo(), ...item });
    setTab("content");
    setFormError("");
  };

  const close = () => {
    setEditing(null);
    setCreating(false);
    setFormError("");
  };

  const onSave = async () => {
    if (!editing) return;
    if (!editing.title.trim()) {
      setFormError("Title is required.");
      return;
    }
    setBusy(true);
    setFormError("");
    try {
      if (creating) await create(editing);
      else await update(editing.id, editing);
      notify("success", creating ? "Item created" : "Item saved");
      close();
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Save failed";
      setFormError(msg);
      notify("error", "Save failed", msg);
    } finally {
      setBusy(false);
    }
  };

  const onDelete = async (id: string) => {
    if (!confirm("Delete this item? This cannot be undone.")) return;
    setBusy(true);
    try {
      await remove(id);
      notify("success", "Item deleted");
      if (editing?.id === id) close();
    } catch (e) {
      notify("error", "Delete failed", e instanceof Error ? e.message : "");
    } finally {
      setBusy(false);
    }
  };

  return (
    <AdminShell
      title={title}
      description={description}
      actions={
        <button type="button" className="admin-btn admin-btn-primary" onClick={openCreate}>
          <Plus className="size-4" />
          Add new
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

      <div className="admin-card overflow-x-auto">
        {loading ? (
          <p className="p-6 text-sm text-slate-500">Loading…</p>
        ) : items.length === 0 ? (
          <p className="p-6 text-sm text-slate-500">No items yet. Add your first entry.</p>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Status</th>
                <th>Updated</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className="font-semibold text-slate-900">{item.title}</div>
                    <div className="mt-1 line-clamp-2 max-w-md text-xs text-slate-500">
                      {item.description}
                    </div>
                  </td>
                  <td>
                    <span
                      className={
                        item.status === "published"
                          ? "admin-badge admin-badge-published"
                          : item.status === "archived"
                            ? "admin-badge bg-slate-200 text-slate-700"
                            : "admin-badge admin-badge-draft"
                      }
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="whitespace-nowrap text-slate-500">
                    {item.updatedAt
                      ? new Date(String(item.updatedAt)).toLocaleString()
                      : "-"}
                  </td>
                  <td>
                    <div className="flex gap-2">
                      {item.href ? (
                        <a
                          href={`/api/admin/preview?path=${encodeURIComponent(String(item.href))}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="admin-btn admin-btn-ghost !px-3 !py-2"
                          title="Preview"
                        >
                          <Eye className="size-3.5" />
                        </a>
                      ) : null}
                      <button
                        type="button"
                        className="admin-btn admin-btn-ghost !px-3 !py-2"
                        onClick={() => openEdit(item)}
                      >
                        <Pencil className="size-3.5" />
                      </button>
                      <button
                        type="button"
                        className="admin-btn admin-btn-danger !px-3 !py-2"
                        onClick={() => onDelete(item.id)}
                        disabled={busy}
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {editing ? (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-3 sm:items-center">
          <div className="admin-card max-h-[94svh] w-full max-w-3xl overflow-y-auto p-5 sm:p-6">
            <h2 className="text-lg font-semibold">
              {creating ? "Create item" : "Edit item"}
            </h2>
            <div className="mt-4 flex gap-2 border-b border-slate-200 pb-2">
              {(["content", "seo", "workflow"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTab(t)}
                  className={
                    tab === t
                      ? "rounded-full bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white"
                      : "rounded-full px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100"
                  }
                >
                  {t === "seo" ? "SEO" : t[0].toUpperCase() + t.slice(1)}
                </button>
              ))}
            </div>

            {tab === "content" ? (
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <Field label="Title" className="sm:col-span-2">
                  <TextInput
                    value={editing.title}
                    onChange={(e) =>
                      setEditing({ ...editing, title: e.target.value })
                    }
                  />
                </Field>
                <Field label="Slug">
                  <TextInput
                    value={editing.slug}
                    onChange={(e) =>
                      setEditing({ ...editing, slug: e.target.value })
                    }
                  />
                </Field>
                <Field label="Page URL / href">
                  <TextInput
                    value={String(editing.href || "")}
                    onChange={(e) =>
                      setEditing({ ...editing, href: e.target.value })
                    }
                  />
                </Field>
                <div className="sm:col-span-2">
                  <MediaField
                    label="Featured image"
                    value={editing.image}
                    onChange={(url) => setEditing({ ...editing, image: url })}
                  />
                </div>
                <Field label="Short description" className="sm:col-span-2">
                  <TextInput
                    value={editing.description}
                    onChange={(e) =>
                      setEditing({ ...editing, description: e.target.value })
                    }
                  />
                </Field>
                <div className="sm:col-span-2">
                  <label className="admin-label">Body content</label>
                  <RichTextEditor
                    value={editing.body || ""}
                    onChange={(html) => setEditing({ ...editing, body: html })}
                  />
                </div>
                {extraFields.map((field) => (
                  <div key={field.key} className="sm:col-span-2">
                    {field.type === "media" ? (
                      <MediaField
                        label={field.label}
                        value={String(editing[field.key] ?? "")}
                        accept={field.accept || "any"}
                        onChange={(url) =>
                          setEditing({ ...editing, [field.key]: url })
                        }
                      />
                    ) : field.type === "rich" ? (
                      <>
                        <label className="admin-label">{field.label}</label>
                        <RichTextEditor
                          value={String(editing[field.key] ?? "")}
                          onChange={(html) =>
                            setEditing({ ...editing, [field.key]: html })
                          }
                        />
                      </>
                    ) : (
                      <Field label={field.label}>
                        <TextInput
                          value={String(editing[field.key] ?? "")}
                          onChange={(e) =>
                            setEditing({
                              ...editing,
                              [field.key]: e.target.value,
                            })
                          }
                        />
                      </Field>
                    )}
                  </div>
                ))}
              </div>
            ) : null}

            {tab === "seo" ? (
              <div className="mt-5">
                <SeoFieldsEditor
                  value={editing}
                  onChange={(seo) => setEditing({ ...editing, ...seo })}
                />
              </div>
            ) : null}

            {tab === "workflow" ? (
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <Field label="Status">
                  <Select
                    value={editing.status}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        status: e.target.value as PublishStatus,
                      })
                    }
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                    <option value="archived">Archived</option>
                  </Select>
                </Field>
                <Field label="Scheduled publish">
                  <TextInput
                    type="datetime-local"
                    value={String(editing.publishAt || "").slice(0, 16)}
                    onChange={(e) =>
                      setEditing({ ...editing, publishAt: e.target.value })
                    }
                  />
                </Field>
                <Field label="Scheduled unpublish">
                  <TextInput
                    type="datetime-local"
                    value={String(editing.unpublishAt || "").slice(0, 16)}
                    onChange={(e) =>
                      setEditing({ ...editing, unpublishAt: e.target.value })
                    }
                  />
                </Field>
              </div>
            ) : null}

            {formError ? (
              <p className="mt-4 text-sm text-red-600">{formError}</p>
            ) : null}

            <div className="mt-6 flex flex-wrap justify-end gap-2">
              <button type="button" className="admin-btn admin-btn-ghost" onClick={close}>
                Cancel
              </button>
              <button
                type="button"
                className="admin-btn admin-btn-primary"
                onClick={onSave}
                disabled={busy}
              >
                {busy ? "Saving…" : "Save"}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </AdminShell>
  );
}
