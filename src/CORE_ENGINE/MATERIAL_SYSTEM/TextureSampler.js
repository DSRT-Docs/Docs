/**
 * TextureSampler.js
 * Small helper to resolve texture descriptors into backend texture handles.
 *
 * descriptor:
 *   { source: URL|string|Image|ArrayBuffer, wrap: 'repeat'|'clamp', filter: 'linear'|'nearest', type: '2d' }
 *
 * Backend must implement createTextureFromSource(source, options) -> textureHandle
 */

export class TextureSampler {
  constructor(backend) {
    if (!backend) throw new Error('TextureSampler requires backend');
    this.backend = backend;
    this.cache = new Map(); // url/source -> textureHandle
  }

  async get(descriptor) {
    if (!descriptor) return null;
    const key = typeof descriptor.source === 'string' ? descriptor.source : JSON.stringify(descriptor.source).slice(0,60);
    if (this.cache.has(key)) return this.cache.get(key);

    const options = {
      wrap: descriptor.wrap || 'repeat',
      filter: descriptor.filter || 'linear',
      type: descriptor.type || '2d',
      flipY: descriptor.flipY !== undefined ? descriptor.flipY : true
    };

    const tex = await this.backend.createTextureFromSource(descriptor.source, options);
    this.cache.set(key, tex);
    return tex;
  }

  clearCache() {
    this.cache.clear();
  }
}
