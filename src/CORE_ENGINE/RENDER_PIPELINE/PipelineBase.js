/**
 * PipelineBase.js
 * Base class for render pipelines (Forward, Forward+, Clustered).
 * Provides lifecycle hooks and common utilities.
 */

export class PipelineBase {
  /**
   * @param {Object} params
   * @param {Object} params.backend - Low-level renderer backend (implements draw, createBuffer, setState, etc.)
   * @param {Object} params.options - Pipeline options
   */
  constructor({ backend, options = {} } = {}) {
    if (!backend) throw new Error('PipelineBase requires a backend implementation');
    this.backend = backend;
    this.options = options;

    // Common resources
    this.shaderCompiler = null; // set by consumer
    this.shaderCache = null;

    // Statistics
    this.stats = {
      drawCalls: 0,
      triangles: 0,
      lightsCulled: 0,
      clusters: 0
    };
  }

  /**
   * Initialize pipeline (allocate UBOs, caches, shader program templates).
   * Override in subclass.
   */
  async init() {
    // noop
  }

  /**
   * Called each frame before render()
   * @param {Number} dt - delta time in seconds
   */
  beginFrame(dt) {
    this.stats.drawCalls = 0;
    this.stats.triangles = 0;
  }

  /**
   * Render the scene with a camera.
   * Must be implemented by subclass.
   * @param {Scene} scene
   * @param {Camera} camera
   */
  render(scene, camera) {
    throw new Error('render() must be implemented by pipeline subclass');
  }

  /**
   * Cleanup resources
   */
  dispose() {
    // override
  }

  /**
   * Utility: bind a UBO (uniform buffer) with backend abstraction
   * @param {String} name
   * @param {ArrayBuffer} data
   */
  bindUBO(name, data) {
    if (!this.backend || !this.backend.bindUBO) return;
    this.backend.bindUBO(name, data);
  }

  /**
   * Helper to compile & cache shader program.
   * @param {Object} shaderDesc - { vs: string, fs: string, defines: {} }
   */
  async getProgram(shaderDesc) {
    if (!this.shaderCompiler) throw new Error('Pipeline shaderCompiler not set');
    const key = JSON.stringify({ vs: shaderDesc.vs, fs: shaderDesc.fs, defines: shaderDesc.defines || {} });
    let program = this.shaderCache && this.shaderCache.get(key);
    if (!program) {
      program = await this.shaderCompiler.compileProgram(shaderDesc);
      if (this.shaderCache) this.shaderCache.set(key, program);
    }
    return program;
  }
}
