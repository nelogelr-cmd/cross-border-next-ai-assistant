"use client";

import type { HistoryRecord } from "./types";

const STORAGE_KEY = "cross-border-ai-history";

export function getHistory(): HistoryRecord[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as HistoryRecord[]) : [];
  } catch {
    return [];
  }
}

export function saveHistoryRecord(record: HistoryRecord) {
  const history = getHistory();
  window.localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify([record, ...history].slice(0, 20))
  );
}

export function clearHistory() {
  window.localStorage.removeItem(STORAGE_KEY);
}
