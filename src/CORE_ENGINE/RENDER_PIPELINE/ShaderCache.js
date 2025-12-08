/**
 * ShaderCache.js
 * Simple memory cache for compiled shader programs.
 */

export class ShaderCache {
  constructor(maxEntries = 256) {
    this.map = new Map();
    this.maxEntries = maxEntries;
  }

  get(key) {
    const entry = this.map.get(key);
    if (!entry) return null;
    // refresh recency
    this.map.delete(key);
    this.map.set(key, entry);
    return entry.program;
  }

  set(key, program) {
    if (this.map.size >= this.maxEntries) {
      // evict oldest (Map preserves insertion order)
      const firstKey = this.map.keys().next().value;
      this.map.delete(firstKey);
    }
    this.map.set(key, { program, ts: Date.now() });
  }

  clear() {
    this.map.clear();
  }
}
