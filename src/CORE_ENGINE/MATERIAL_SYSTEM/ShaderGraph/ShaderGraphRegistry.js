/**
 * ShaderGraphRegistry
 * Central registry of node types and helper to create nodes and generate GLSL per node.
 */

import { ShaderGraphNode } from './ShaderGraphNode.js';

class NodeFactory {
  constructor() {
    this.types = new Map();
  }

  register(type, generatorFn, defaultParams = {}) {
    this.types.set(type, { generatorFn, defaultParams });
  }

  listTypes() {
    return Array.from(this.types.keys());
  }

  create(type, params = {}) {
    const def = this.types.get(type);
    if (!def) throw new Error(`Unknown node type ${type}`);
    const node = new ShaderGraphNode(type, Object.assign({}, def.defaultParams, params));
    // attach generator reference
    node.generate = () => def.generatorFn(node);
    return node;
  }

  generateNodeGLSL(node) {
    const def = this.types.get(node.type);
    if (!def) return '// unknown node';
    return def.generatorFn(node).code || '// no code';
  }
}

export const shaderGraphRegistry = new NodeFactory();

// Register built-in nodes
shaderGraphRegistry.register('TextureSample', (node) => {
  const sampler = node.params.samplerName || 'u_baseColorTex';
  const uv = node.params.uv || 'v_uv';
  const out = `${node.id}_col`;
  const code = `vec4 ${out} = texture(${sampler}, ${uv});`;
  // expose output variable name
  node.outputs = { color: out };
  return { code, outputs: node.outputs };
}, { samplerName: 'u_baseColorTex' });

shaderGraphRegistry.register('PBRMaster', (node) => {
  const base = node.inputs?.get('baseColor') || 'vec4(1.0)';
  const out = `${node.id}_out`;
  const code = `vec4 ${out} = ${base};`;
  node.outputs = { color: out };
  return { code, outputs: node.outputs };
});

shaderGraphRegistry.register('Multiply', (node) => {
  const a = node.inputs?.get('a') || '1.0';
  const b = node.inputs?.get('b') || '1.0';
  const out = `${node.id}_mul`;
  const code = `float ${out} = (${a}) * (${b});`;
  node.outputs = { value: out };
  return { code, outputs: node.outputs };
});

shaderGraphRegistry.register('Add', (node) => {
  const a = node.inputs?.get('a') || '0.0';
  const b = node.inputs?.get('b') || '0.0';
  const out = `${node.id}_add`;
  const code = `float ${out} = (${a}) + (${b});`;
  node.outputs = { value: out };
  return { code, outputs: node.outputs };
});
