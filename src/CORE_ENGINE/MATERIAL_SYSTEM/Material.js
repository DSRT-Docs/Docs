/**
 * Material.js
 * Base material class. Holds uniform values, textures, defines and compilation hooks.
 *
 * Usage:
 *   const mat = new Material({ name: 'Base' });
 *   mat.setUniform('uColor', [1,0,0,1]);
 *   await mat.compile(shaderCompiler, shaderCache, backend);
 */

export class Material {
  /**
   * @param {Object} opts
   * @param {String} opts.name
   * @param {Boolean} opts.transparent
   * @param {Object} opts.defines
   */
  constructor({ name = 'Material', transparent = false, defines = {} } = {}) {
    this.name = name;
    this.transparent = transparent;
    this.defines = Object.assign({}, defines);

    // Uniforms is a map name -> value (number, array, TypedArray)
    this.uniforms = new Map();

    // Textures map name -> { source, wrap, filter, samplerOptions }
    this.textures = new Map();

    // Optional shader source override (for quick materials)
    this.vertexShader = null;
    this.fragmentShader = null;

    // Compiled program handle (backend-specific)
    this.program = null;

    // Metadata for sorting / batching
    this.sortKey = 0;
    this.isDoubleSided = false;
  }

  setUniform(name, value) {
    this.uniforms.set(name, value);
    return this;
  }

  getUniform(name) {
    return this.uniforms.get(name);
  }

  setTexture(name, textureDescriptor) {
    // textureDescriptor: { source, wrap, filter, type, sampler }
    this.textures.set(name, textureDescriptor);
    return this;
  }

  removeTexture(name) {
    this.textures.delete(name);
    return this;
  }

  setDefine(name, value = 1) {
    this.defines[name] = value;
    return this;
  }

  removeDefine(name) {
    delete this.defines[name];
    return this;
  }

  /**
   * Compile/prepare program using provided shaderCompiler and shaderCache.
   * Backend provides createProgram semantics used inside ShaderCompiler previously.
   *
   * @param {ShaderCompiler} shaderCompiler
   * @param {ShaderCache} shaderCache
   * @param {Object} backend - optional backend for compile-time capability queries
   */
  async compile(shaderCompiler, shaderCache, backend) {
    if (!shaderCompiler) throw new Error('Material.compile requires shaderCompiler');

    const vs = this.vertexShader || this.getDefaultVertexShader();
    const fs = this.fragmentShader || this.getDefaultFragmentShader();

    const shaderDesc = {
      vs,
      fs,
      defines: this.defines
    };

    const key = `${this.name}::${JSON.stringify(shaderDesc)}`;
    if (shaderCache) {
      const program = shaderCache.get(key);
      if (program) {
        this.program = program;
        return this.program;
      }
    }

    const program = await shaderCompiler.compileProgram(shaderDesc);
    this.program = program;
    if (shaderCache) shaderCache.set(key, program);
    return program;
  }

  /**
   * Default pass-through vertex shader stub (GLSL ES 3.0-like).
   * Override in subclasses.
   */
  getDefaultVertexShader() {
    return `#version 300 es
    layout(location = 0) in vec3 a_position;
    layout(location = 1) in vec3 a_normal;
    layout(location = 2) in vec2 a_uv;

    uniform mat4 u_model;
    uniform mat4 u_view;
    uniform mat4 u_proj;

    out vec3 v_normal;
    out vec2 v_uv;
    out vec3 v_world;

    void main() {
      vec4 world = u_model * vec4(a_position, 1.0);
      v_world = world.xyz;
      v_normal = mat3(u_model) * a_normal;
      v_uv = a_uv;
      gl_Position = u_proj * u_view * world;
    }`;
  }

  /**
   * Default fragment shader stub — simple color fallback.
   * Override in subclasses.
   */
  getDefaultFragmentShader() {
    return `#version 300 es
    precision highp float;
    in vec3 v_normal;
    in vec2 v_uv;
    in vec3 v_world;

    uniform vec4 u_baseColor;

    out vec4 outColor;
    void main() {
      outColor = u_baseColor;
    }`;
  }
}
