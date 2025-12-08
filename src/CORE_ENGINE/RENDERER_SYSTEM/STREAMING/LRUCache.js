/**
 * Simple LRU Cache for binary or texture assets.
 * Values expected to be { data, sizeBytes }
 */
export class LRUCache {
  constructor(maxSizeBytes = 256 * 1024 * 1024) {
    this.maxSizeBytes = maxSizeBytes;
    this.currentSizeBytes = 0;
    this.map = new Map(); // key -> { data, sizeBytes, ts }
  }

  has(key) {
    return this.map.has(key);
  }

  get(key) {
    const entry = this.map.get(key);
    if (!entry) return null;

    entry.ts = performance.now();
    this.map.set(key, entry);
    return entry.data;
  }

  set(key, data, sizeBytes) {
    if (sizeBytes > this.maxSizeBytes) {
      console.warn(`LRUCache: Asset "${key}" exceeds max cache size`);
      return;
    }

    if (this.map.has(key)) {
      const old = this.map.get(key);
      this.currentSizeBytes -= old.sizeBytes;
      this.map.delete(key);
    }

    this.map.set(key, {
      data,
      sizeBytes,
      ts: performance.now()
    });

    this.currentSizeBytes += sizeBytes;
    this.evictIfNeeded();
  }

  delete(key) {
    const entry = this.map.get(key);
    if (!entry) return;

    this.currentSizeBytes -= entry.sizeBytes;
    this.map.delete(key);
  }

  clear() {
    this.map.clear();
    this.currentSizeBytes = 0;
  }

  evictIfNeeded() {
    if (this.currentSizeBytes <= this.maxSizeBytes) return;

    const sorted = [...this.map.entries()].sort((a, b) => a[1].ts - b[1].ts);

    for (const [key, entry] of sorted) {
      this.map.delete(key);
      this.currentSizeBytes -= entry.sizeBytes;

      if (this.currentSizeBytes <= this.maxSizeBytes) break;
    }
  }
                                                }
