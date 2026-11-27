const STORAGE_KEY = "sitegrade-audit-history-v1";

export function readHistory() {
  try {
    const value = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(value) ? value : [];
  } catch { return []; }
}

export function saveSummary(summary) {
  const previous = readHistory();
  const entry = { ...summary, id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}` };
  const same = previous.findIndex((item) => item.url === entry.url && item.strategy === entry.strategy);
  if (same >= 0) previous.splice(same, 1);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify([entry, ...previous].slice(0, 50)));
}

export function removeHistoryItem(id) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(readHistory().filter((item) => item.id !== id)));
}

export function clearHistory() { window.localStorage.removeItem(STORAGE_KEY); }
