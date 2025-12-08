/**
 * MaterialInstance.js
 * Lightweight per-object overrides of a base Material.
 * Stores only overrides (uniforms / textures / defines) and resolves them at bind time.
 *
 * Usage:
 *  const inst = new MaterialInstance(baseMaterial);
 *  inst.setUniformOverride('u_baseColor', [1,0,0,1]);
 *  renderer.setMaterial(inst); // backend should resolve
 */

export class MaterialInstance {
  /**
   * @param {Material} base
   */
  constructor(base) {
    this.base = base;
    this.uniformOverrides = new Map();
    this.textureOverrides = new Map();
    this.defineOverrides = Object.create(null);
    this.program = null; // resolved program handle (optional)
  }

  setUniformOverride(name, value) {
    this.uniformOverrides.set(name, value);
    return this;
  }

  getUniform(name) {
    if (this.uniformOverrides.has(name)) return this.uniformOverrides.get(name);
    return this.base.getUniform(name);
  }

  setTextureOverride(name, descriptor) {
    this.textureOverrides.set(name, descriptor);
    return this;
  }

  getTexture(name) {
    if (this.textureOverrides.has(name)) return this.textureOverrides.get(name);
    return this.base.textures.get(name);
  }

  setDefineOverride(name, value) {
    this.defineOverrides[name] = value;
    return this;
  }

  /**
   * Resolve program using shaderCompiler / shaderCache by merging defines.
   */
  async compile(shaderCompiler, shaderCache, backend) {
    // Merge defines: base defines overridden by instance defines
    const mergedDefines = Object.assign({}, this.base.defines, this.defineOverrides);

    const shaderDesc = {
      vs: this.base.vertexShader || this.base.getDefaultVertexShader(),
      fs: this.base.fragmentShader || this.base.getDefaultFragmentShader(),
      defines: mergedDefines
    };

    const key = `${this.base.name}::instance::${JSON.stringify(shaderDesc)}`;
    if (shaderCache) {
      const p = shaderCache.get(key);
      if (p) { this.program = p; return p; }
    }

    const program = await shaderCompiler.compileProgram(shaderDesc);
    this.program = program;
    if (shaderCache) shaderCache.set(key, program);
    return program;
  }

  /**
   * Build a plain uniform dictionary to send to backend (resolving overrides).
   */
  buildUniforms() {
    const out = {};
    // start with base
    for (const [k, v] of this.base.uniforms.entries()) out[k] = v;
    // apply overrides
    for (const [k, v] of this.uniformOverrides.entries()) out[k] = v;
    return out;
  }
}
