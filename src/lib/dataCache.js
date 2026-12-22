// ==========================================================================
// CHRIS SHOPPER — STALE-WHILE-REVALIDATE (SWR) DATA CACHE
// Lightweight in-memory + sessionStorage cache for instant tab switching
// and zero redundant Firestore reads across clustered views.
// ==========================================================================

const memoryStore = new Map();
const PREFIX = 'cs_swr_';

export function getCachedData(key, maxAgeMs = 120000) {
  const now = Date.now();

  // 1. Fastest path: in-memory Map
  const mem = memoryStore.get(key);
  if (mem) {
    return {
      data: mem.data,
      isFresh: now - mem.timestamp < maxAgeMs,
    };
  }

  // 2. Fallback: sessionStorage (survives soft reloads, instant parse)
  try {
    const raw = window.sessionStorage.getItem(PREFIX + key);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.timestamp !== undefined) {
        memoryStore.set(key, parsed);
        return {
          data: parsed.data,
          isFresh: now - parsed.timestamp < maxAgeMs,
        };
      }
    }
  } catch {
    // Ignore storage errors
  }

  return null;
}

export function setCachedData(key, data) {
  const entry = { data, timestamp: Date.now() };
  memoryStore.set(key, entry);
  try {
    window.sessionStorage.setItem(PREFIX + key, JSON.stringify(entry));
  } catch {
    // Ignore quota / privacy errors
  }
}

export function invalidateCache(keyOrPrefix) {
  for (const k of Array.from(memoryStore.keys())) {
    if (k === keyOrPrefix || k.startsWith(keyOrPrefix)) {
      memoryStore.delete(k);
    }
  }
  try {
    const targetPrefix = PREFIX + keyOrPrefix;
    const toRemove = [];
    for (let i = 0; i < window.sessionStorage.length; i++) {
      const sk = window.sessionStorage.key(i);
      if (sk && (sk === targetPrefix || sk.startsWith(targetPrefix))) {
        toRemove.push(sk);
      }
    }
    toRemove.forEach((sk) => window.sessionStorage.removeItem(sk));
  } catch {
    // Ignore storage errors
  }
}
