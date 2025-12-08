/**
 * RenderPassBuilder.js
 * Helper to build render passes (clear, state, uniforms, attachments)
 * This is pipeline-agnostic and produces a descriptor the backend can consume.
 */

export class RenderPassBuilder {
  constructor() {
    this.clearColor = null;
    this.clearDepth = true;
    this.renderTargets = []; // list of attachments
    this.state = {
      depthTest: true,
      depthWrite: true,
      blend: false,
      cull: 'back'
    };
    this.uniforms = new Map();
  }

  setClearColor(r, g, b, a = 1) {
    this.clearColor = [r, g, b, a];
    return this;
  }

  setClearDepth(enabled) {
    this.clearDepth = !!enabled;
    return this;
  }

  addRenderTarget(target) {
    this.renderTargets.push(target);
    return this;
  }

  setState(state) {
    Object.assign(this.state, state);
    return this;
  }

  setUniform(name, data) {
    this.uniforms.set(name, data);
    return this;
  }

  build() {
    // produce a plain descriptor
    const uniforms = {};
    for (const [k, v] of this.uniforms.entries()) uniforms[k] = v;
    return {
      clearColor: this.clearColor,
      clearDepth: this.clearDepth,
      renderTargets: this.renderTargets.slice(),
      state: Object.assign({}, this.state),
      uniforms
    };
  }
}
