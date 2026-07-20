"use client";

import { useCallback, useEffect, useState } from "react";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical } from "lucide-react";
import type { HomepageSection } from "@/cms/types";
import { AdminShell } from "./AdminShell";
import { adminFetch } from "./useAdminApi";
import { useToast } from "./Toast";

function Row({
  section,
  onToggle,
}: {
  section: HomepageSection;
  onToggle: () => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: section.id });

  return (
    <div
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
      }}
      className="admin-card flex items-center gap-3 p-4"
    >
      <button
        type="button"
        className="cursor-grab rounded-md p-1 text-slate-400 hover:bg-slate-100"
        aria-label="Drag to reorder"
        {...attributes}
        {...listeners}
      >
        <GripVertical className="size-4" />
      </button>
      <div className="min-w-0 flex-1">
        <p className="font-semibold text-slate-900">{section.label}</p>
        <p className="text-xs text-slate-500">{section.key}</p>
      </div>
      <label className="inline-flex items-center gap-2 text-sm font-medium">
        <input type="checkbox" checked={section.enabled} onChange={onToggle} />
        {section.enabled ? "Enabled" : "Disabled"}
      </label>
    </div>
  );
}

export function HomepageBuilder() {
  const [data, setData] = useState<HomepageSection[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { notify } = useToast();
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } })
  );

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await adminFetch<{ data: HomepageSection[] }>(
        "/api/admin/homepage"
      );
      setData(res.data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const onDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = data.findIndex((s) => s.id === active.id);
    const newIndex = data.findIndex((s) => s.id === over.id);
    setData(arrayMove(data, oldIndex, newIndex));
  };

  if (loading) {
    return (
      <AdminShell
        title="Homepage Builder"
        description="Reorder and enable homepage sections."
      >
        <p className="text-sm text-slate-500">Loading…</p>
      </AdminShell>
    );
  }

  return (
    <AdminShell
      title="Homepage Builder"
      description="Drag to reorder sections. Enable or disable without coding. Section visuals stay exactly as approved."
      actions={
        <button
          type="button"
          className="admin-btn admin-btn-primary"
          disabled={saving}
          onClick={async () => {
            setSaving(true);
            try {
              await adminFetch("/api/admin/homepage", {
                method: "PUT",
                body: JSON.stringify({ data }),
              });
              notify("success", "Homepage layout saved");
            } catch (e) {
              notify(
                "error",
                "Save failed",
                e instanceof Error ? e.message : ""
              );
            } finally {
              setSaving(false);
            }
          }}
        >
          {saving ? "Saving…" : "Save layout"}
        </button>
      }
    >
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={onDragEnd}
      >
        <SortableContext
          items={data.map((s) => s.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-3">
            {data.map((section, index) => (
              <Row
                key={section.id}
                section={section}
                onToggle={() => {
                  const next = [...data];
                  next[index] = { ...section, enabled: !section.enabled };
                  setData(next);
                }}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </AdminShell>
  );
}
