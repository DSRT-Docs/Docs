/**
 * ShaderGraphNode.js
 * Basic node for a shader graph. Each node has inputs, outputs and a snippet generator.
 *
 * This is intentionally minimal — a node returns a GLSL snippet and its output variable name.
 */

export class ShaderGraphNode {
  /**
   * @param {String} type - e.g., 'TextureSample', 'Multiply', 'Add', 'PBRMaster'
   * @param {Object} params - node-specific parameters
   */
  constructor(type, params = {}) {
    this.type = type;
    this.params = params;
    this.inputs = new Map();
    this.outputs = new Map();
    this.id = `${type}_${Math.random().toString(36).slice(2,9)}`;
  }

  setInput(name, value) {
    this.inputs.set(name, value);
    return this;
  }

  getOutput(name) {
    return this.outputs.get(name);
  }

  /**
   * Generate GLSL code snippet for this node.
   * Must return { code: string, outputs: { name: varName } }
   */
  generate() {
    // Provide a small set of node types by default
    switch (this.type) {
      case 'TextureSample': {
        const uv = this.inputs.get('uv') || 'v_uv';
        const sampler = this.params.samplerName || 'u_baseColorTex';
        const outVar = `${this.id}_col`;
        const code = `vec4 ${outVar} = texture(${sampler}, ${uv});\n`;
        return { code, outputs: { color: outVar } };
      }
      case 'Multiply': {
        const a = this.inputs.get('a') || '1.0';
        const b = this.inputs.get('b') || '1.0';
        const outVar = `${this.id}_mul`;
        const code = `float ${outVar} = (${a}) * (${b});\n`;
        return { code, outputs: { value: outVar } };
      }
      case 'Add': {
        const a = this.inputs.get('a') || '0.0';
        const b = this.inputs.get('b') || '0.0';
        const outVar = `${this.id}_add`;
        const code = `float ${outVar} = (${a}) + (${b});\n`;
        return { code, outputs: { value: outVar } };
      }
      case 'PBRMaster': {
        // Master node that writes final color: expects inputs baseColor, metallic, roughness, normal
        const base = this.inputs.get('baseColor') || 'vec4(1.0)';
        const outVar = `${this.id}_out`;
        const code = `vec4 ${outVar} = ${base};\n`; // Placeholder — real master should compute lighting
        return { code, outputs: { color: outVar } };
      }
      default:
        return { code: `// Unknown node type ${this.type}\n`, outputs: {} };
    }
  }
}
