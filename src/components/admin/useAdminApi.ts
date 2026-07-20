"use client";

import { useCallback, useEffect, useState } from "react";

export async function adminFetch<T>(
  url: string,
  init?: RequestInit
): Promise<T> {
  const res = await fetch(url, {
    ...init,
    headers: {
      ...(init?.body instanceof FormData
        ? {}
        : { "Content-Type": "application/json" }),
      ...(init?.headers || {}),
    },
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(json.error || "Request failed");
  }
  return json as T;
}

export function useSingleton<T>(key: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await adminFetch<{ data: T }>(`/api/admin/singleton/${key}`);
      setData(res.data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load");
    } finally {
      setLoading(false);
    }
  }, [key]);

  useEffect(() => {
    void load();
  }, [load]);

  const save = async (next: T) => {
    setSaving(true);
    setError("");
    setMessage("");
    try {
      const res = await adminFetch<{ data: T }>(`/api/admin/singleton/${key}`, {
        method: "PUT",
        body: JSON.stringify({ data: next }),
      });
      setData(res.data);
      setMessage("Saved successfully.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to save");
    } finally {
      setSaving(false);
    }
  };

  return { data, setData, loading, saving, error, message, save, reload: load };
}

export function useCollection<T extends { id: string }>(key: string) {
  const [items, setItems] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await adminFetch<{ data: T[] }>(`/api/admin/collection/${key}`);
      setItems(res.data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load");
    } finally {
      setLoading(false);
    }
  }, [key]);

  useEffect(() => {
    void load();
  }, [load]);

  const create = async (payload: Partial<T>) => {
    setMessage("");
    const res = await adminFetch<{ data: T; all: T[] }>(
      `/api/admin/collection/${key}`,
      { method: "POST", body: JSON.stringify(payload) }
    );
    setItems(res.all);
    setMessage("Item created.");
    return res.data;
  };

  const update = async (id: string, payload: Partial<T>) => {
    setMessage("");
    const res = await adminFetch<{ data: T; all: T[] }>(
      `/api/admin/collection/${key}/${id}`,
      { method: "PUT", body: JSON.stringify(payload) }
    );
    setItems(res.all);
    setMessage("Item updated.");
    return res.data;
  };

  const remove = async (id: string) => {
    setMessage("");
    const res = await adminFetch<{ all: T[] }>(
      `/api/admin/collection/${key}/${id}`,
      { method: "DELETE" }
    );
    setItems(res.all);
    setMessage("Item deleted.");
  };

  return { items, loading, error, message, create, update, remove, reload: load };
}
