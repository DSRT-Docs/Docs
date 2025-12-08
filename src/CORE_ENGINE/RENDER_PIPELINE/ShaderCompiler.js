/**
 * ShaderCompiler.js
 * High-level shader compilation & preprocessing (string-based).
 * Responsibilities:
 *  - inject common defines/uniform blocks
 *  - handle #include-like chunks
 *  - apply simple optimization passes (strip comments, dedupe)
 *
 * The actual GPU compile is delegated to backend via backend.createProgram(vsSource, fsSource).
 */

export class ShaderCompiler {
  constructor({ backend, chunks = {} } = {}) {
    if (!backend) throw new Error('ShaderCompiler requires a backend');
    this.backend = backend;
    this.chunks = chunks; // { name: source }
    this.prepend = '';
  }

  /**
   * Add global shader chunk
   * @param {String} name
   * @param {String} source
   */
  addChunk(name, source) {
    this.chunks[name] = source;
  }

  /**
   * Simple include resolver: replaces `#pragma include <name>` with chunk content
   */
  _resolveIncludes(src) {
    return src.replace(/#pragma\s+include\s+<([\w\-\.]+)>/g, (m, name) => {
      return this.chunks[name] || `/* missing chunk ${name} */`;
    });
  }

  _stripComments(src) {
    // remove /* */ and // comments (conservative)
    return src.replace(/\/\*[\s\S]*?\*\/|\/\/.*/g, '');
  }

  _applyDefines(src, defines = {}) {
    let out = '';
    for (const k in defines) {
      out += `#define ${k} ${defines[k]}\n`;
    }
    return out + src;
  }

  async compileProgram({ vs, fs, defines = {} } = {}) {
    let vsSrc = this.prepend + this._applyDefines(this._resolveIncludes(this._stripComments(vs)), defines);
    let fsSrc = this.prepend + this._applyDefines(this._resolveIncludes(this._stripComments(fs)), defines);

    // Delegate to backend for real compilation (e.g., WebGLProgram or GPU shader module)
    const program = await this.backend.createProgram(vsSrc, fsSrc);
    return program;
  }
}
