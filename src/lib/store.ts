import { useSyncExternalStore } from "react";
import type { SiteData } from "./types";
import { seedData } from "./seed";

const KEY = "haimora-site-data-v1";
let cache: SiteData | null = null;
const listeners = new Set<() => void>();

function load(): SiteData {
  if (cache) return cache;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<SiteData>;
      cache = { ...seedData, ...parsed } as SiteData;
      return cache;
    }
  } catch {
    /* invalid data falls back to seed */
  }
  cache = seedData;
  return cache;
}

function save(next: SiteData) {
  cache = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    alert("Storage is full. Try using smaller images or image URLs.");
  }
  listeners.forEach((l) => l());
}

export function useSiteData(): SiteData {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    load,
    () => seedData,
  );
}

export const newId = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36);

export function updateData(fn: (d: SiteData) => SiteData, activity?: string) {
  const next = fn(load());
  if (activity) {
    next.activity = [{ id: newId(), text: activity, at: new Date().toISOString() }, ...next.activity].slice(0, 30);
  }
  save(next);
}

type ListKey = "products" | "categories" | "remedies" | "founders" | "gallery" | "enquiries";

export function upsertItem<K extends ListKey>(key: K, item: SiteData[K][number], label: string) {
  updateData((d) => {
    const list = d[key] as Array<{ id: string }>;
    const exists = list.some((x) => x.id === item.id);
    const nextList = exists ? list.map((x) => (x.id === item.id ? item : x)) : [item, ...list];
    return { ...d, [key]: nextList };
  }, `${label}`);
}

export function removeItem(key: ListKey, id: string, label: string) {
  updateData((d) => ({ ...d, [key]: (d[key] as Array<{ id: string }>).filter((x) => x.id !== id) }), label);
}

export function resetDemoData() {
  save({ ...seedData, activity: [] });
}
