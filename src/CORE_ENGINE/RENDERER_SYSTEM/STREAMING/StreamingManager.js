import { EventEmitter } from '../../UTILITIES_SYSTEM/EventDispatcher.js';
import { PriorityQueue } from './PriorityQueue.js';
import { LRUCache } from './LRUCache.js';
import { StreamingRequest } from './StreamingRequest.js';
import { StreamingPriority, RequestState } from './StreamingStates.js';

export class StreamingManager extends EventEmitter {
  constructor(options = {}) {
    super();

    this.maxConcurrent = options.maxConcurrent || 4;
    this.cacheSizeMB = options.cacheMB || 512;

    this.queue = new PriorityQueue();
    this.active = new Map();

    this.cache = new LRUCache(this.cacheSizeMB * 1024 * 1024);
  }

  request(url, priority = StreamingPriority.MEDIUM, options = {}) {
    return new Promise((resolve, reject) => {
      // Cached fast path
      if (this.cache.has(url)) {
        return resolve(this.cache.get(url));
      }

      const req = new StreamingRequest(url, priority, options, resolve, reject);
      this.queue.push(req);
      this._pump();
    });
  }

  cancel(url) {
    // Cancel active download
    if (this.active.has(url)) {
      const req = this.active.get(url);
      req.cancel();
      this.active.delete(url);
      return true;
    }

    // Remove from queue
    const removed = this.queue.remove(r => r.url === url);
    if (removed) removed.cancel();
    return !!removed;
  }

  async _pump() {
    while (this.active.size < this.maxConcurrent && !this.queue.isEmpty()) {
      const req = this.queue.pop();

      req.state = RequestState.DOWNLOADING;
      this.active.set(req.url, req);

      try {
        const data = await this._download(req);
        req.state = RequestState.PROCESSING;

        const processed = await this._process(data, req.options);
        this.cache.set(req.url, processed, data.byteLength || data.length || 1);

        req.state = RequestState.COMPLETED;
        this.active.delete(req.url);

        req.resolve(processed);
        this.emit('complete', req.url);

      } catch (err) {
        req.state = RequestState.FAILED;
        this.active.delete(req.url);
        req.reject(err);
        this.emit('error', req.url, err);
      }
    }
  }

  async _download(req) {
    try {
      const response = await fetch(req.url, { signal: req.signal });
      if (!response.ok) throw new Error(`Failed to fetch ${req.url}`);

      const reader = response.body?.getReader();
      if (!reader) {
        const ab = await response.arrayBuffer();
        return new Uint8Array(ab);
      }

      const chunks = [];
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        chunks.push(value);
        req.bytesReceived += value.byteLength;
        req.totalBytes = Number(response.headers.get('content-length')) || 0;

        this.emit('progress', {
          url: req.url,
          received: req.bytesReceived,
          total: req.totalBytes
        });
      }

      return this._concatChunks(chunks);

    } catch (err) {
      if (err.name === 'AbortError')
        throw new Error(`Download aborted for ${req.url}`);
      throw err;
    }
  }

  _concatChunks(chunks) {
    let total = 0;
    for (const c of chunks) total += c.byteLength;

    const merged = new Uint8Array(total);
    let offset = 0;

    for (const c of chunks) {
      merged.set(c, offset);
      offset += c.byteLength;
    }
    return merged;
  }

  async _process(binary, options) {
    switch (options.type) {
      case 'json':
        return JSON.parse(new TextDecoder().decode(binary));

      case 'image':
        return await this._binaryToImage(binary);

      default:
        return binary;
    }
  }

  async _binaryToImage(binary) {
    return new Promise((resolve, reject) => {
      const blob = new Blob([binary]);
      const url = URL.createObjectURL(blob);

      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        resolve(img);
      };
      img.onerror = reject;

      img.src = url;
    });
  }
  }
