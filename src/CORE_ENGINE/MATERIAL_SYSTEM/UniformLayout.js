/**
 * UniformLayout.js
 * Utility to pack a JS object of uniforms into a tightly-packed ArrayBuffer for UBO upload.
 *
 * Simple layout: floats & vectors only (float, vec2, vec3, vec4, mat4)
 * Not a complete std140 implementation — provides a pragmatic layout for engine use.
 */

export class UniformLayout {
  constructor(schema = {}) {
    // schema: { name: 'u_model', type: 'mat4' | 'vec4' | 'float' | 'vec3' | 'vec2' }
    this.schema = schema;
    this.offsets = {};
    this.sizeBytes = 0;
    this._computeLayout();
  }

  _typeSize(type) {
    switch (type) {
      case 'float': return 4;
      case 'vec2': return 8;
      case 'vec3': return 12;
      case 'vec4': return 16;
      case 'mat4': return 64;
      default: throw new Error(`Unknown type ${type}`);
    }
  }

  _computeLayout() {
    let offset = 0;
    for (const [name, type] of Object.entries(this.schema)) {
      const size = this._typeSize(type);
      // Align to 4 bytes
      const pad = (4 - (offset % 4)) % 4;
      offset += pad;
      this.offsets[name] = offset;
      offset += size;
    }
    this.sizeBytes = offset;
  }

  /**
   * Pack values into ArrayBuffer according to schema.
   * @param {Object} values - { name: value }
   */
  pack(values = {}) {
    const buffer = new ArrayBuffer(this.sizeBytes);
    const dv = new DataView(buffer);
    const float32 = new Float32Array(buffer);
    for (const [name, type] of Object.entries(this.schema)) {
      const offset = this.offsets[name] / 4; // in floats
      const v = values[name];
      if (v === undefined) continue;
      switch (type) {
        case 'float':
          float32[offset] = v;
          break;
        case 'vec2':
          float32.set([v[0], v[1]], offset);
          break;
        case 'vec3':
          float32.set([v[0], v[1], v[2]], offset);
          break;
        case 'vec4':
          float32.set([v[0], v[1], v[2], v[3]], offset);
          break;
        case 'mat4':
          // assume column-major 16 floats
          float32.set(v, offset);
          break;
      }
    }
    return buffer;
  }
}
