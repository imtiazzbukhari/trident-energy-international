"use client";

import { useState } from "react";
import type { FooterContent, FooterColumn, FooterLink } from "@/cms/types";
import { AdminShell } from "./AdminShell";
import { Field, TextInput } from "./Field";
import { useSingleton } from "./useAdminApi";

function newLink(): FooterLink {
  return { id: `link-${crypto.randomUUID().slice(0, 8)}`, label: "", href: "/" };
}

function newColumn(): FooterColumn {
  return {
    id: `col-${crypto.randomUUID().slice(0, 8)}`,
    title: "New column",
    links: [newLink()],
  };
}

export function FooterEditor() {
  const { data, setData, loading, saving, error, message, save } =
    useSingleton<FooterContent>("footer");
  const [localError, setLocalError] = useState("");

  if (loading || !data) {
    return (
      <AdminShell title="Footer Management" description="Edit footer columns and legal links.">
        <p className="text-sm text-slate-500">Loading…</p>
      </AdminShell>
    );
  }

  const updateColumn = (index: number, next: FooterColumn) => {
    const columns = [...data.columns];
    columns[index] = next;
    setData({ ...data, columns });
  };

  return (
    <AdminShell
      title="Footer Management"
      description="Edit footer tagline, columns, and legal links shown site-wide."
      actions={
        <button
          type="button"
          className="admin-btn admin-btn-primary"
          disabled={saving}
          onClick={async () => {
            setLocalError("");
            try {
              await save(data);
            } catch (e) {
              setLocalError(e instanceof Error ? e.message : "Save failed");
            }
          }}
        >
          {saving ? "Saving…" : "Save footer"}
        </button>
      }
    >
      {message ? (
        <p className="mb-4 rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
          {message}
        </p>
      ) : null}
      {error || localError ? (
        <p className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          {error || localError}
        </p>
      ) : null}

      <div className="admin-card mb-5 grid gap-4 p-5 sm:grid-cols-2 sm:p-6">
        <Field label="Tagline" className="sm:col-span-2">
          <TextInput
            value={data.tagline}
            onChange={(e) => setData({ ...data, tagline: e.target.value })}
          />
        </Field>
        <Field label="Copyright name" className="sm:col-span-2">
          <TextInput
            value={data.copyright}
            onChange={(e) => setData({ ...data, copyright: e.target.value })}
          />
        </Field>
      </div>

      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">Columns</h2>
        <button
          type="button"
          className="admin-btn admin-btn-ghost"
          onClick={() =>
            setData({ ...data, columns: [...data.columns, newColumn()] })
          }
        >
          Add column
        </button>
      </div>

      <div className="space-y-4">
        {data.columns.map((column, colIndex) => (
          <div key={column.id} className="admin-card p-5">
            <div className="mb-4 flex flex-wrap items-end gap-3">
              <Field label="Column title" className="min-w-[12rem] flex-1">
                <TextInput
                  value={column.title}
                  onChange={(e) =>
                    updateColumn(colIndex, { ...column, title: e.target.value })
                  }
                />
              </Field>
              <button
                type="button"
                className="admin-btn admin-btn-danger"
                onClick={() =>
                  setData({
                    ...data,
                    columns: data.columns.filter((_, i) => i !== colIndex),
                  })
                }
              >
                Remove column
              </button>
            </div>

            <div className="space-y-3">
              {column.links.map((link, linkIndex) => (
                <div key={link.id} className="grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
                  <TextInput
                    placeholder="Label"
                    value={link.label}
                    onChange={(e) => {
                      const links = [...column.links];
                      links[linkIndex] = { ...link, label: e.target.value };
                      updateColumn(colIndex, { ...column, links });
                    }}
                  />
                  <TextInput
                    placeholder="/path"
                    value={link.href}
                    onChange={(e) => {
                      const links = [...column.links];
                      links[linkIndex] = { ...link, href: e.target.value };
                      updateColumn(colIndex, { ...column, links });
                    }}
                  />
                  <button
                    type="button"
                    className="admin-btn admin-btn-ghost"
                    onClick={() =>
                      updateColumn(colIndex, {
                        ...column,
                        links: column.links.filter((_, i) => i !== linkIndex),
                      })
                    }
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <button
              type="button"
              className="admin-btn admin-btn-ghost mt-4"
              onClick={() =>
                updateColumn(colIndex, {
                  ...column,
                  links: [...column.links, newLink()],
                })
              }
            >
              Add link
            </button>
          </div>
        ))}
      </div>

      <div className="admin-card mt-6 p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Legal links</h2>
          <button
            type="button"
            className="admin-btn admin-btn-ghost"
            onClick={() =>
              setData({
                ...data,
                legalLinks: [...data.legalLinks, newLink()],
              })
            }
          >
            Add legal link
          </button>
        </div>
        <div className="space-y-3">
          {data.legalLinks.map((link, index) => (
            <div key={link.id} className="grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
              <TextInput
                value={link.label}
                onChange={(e) => {
                  const legalLinks = [...data.legalLinks];
                  legalLinks[index] = { ...link, label: e.target.value };
                  setData({ ...data, legalLinks });
                }}
              />
              <TextInput
                value={link.href}
                onChange={(e) => {
                  const legalLinks = [...data.legalLinks];
                  legalLinks[index] = { ...link, href: e.target.value };
                  setData({ ...data, legalLinks });
                }}
              />
              <button
                type="button"
                className="admin-btn admin-btn-ghost"
                onClick={() =>
                  setData({
                    ...data,
                    legalLinks: data.legalLinks.filter((_, i) => i !== index),
                  })
                }
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
