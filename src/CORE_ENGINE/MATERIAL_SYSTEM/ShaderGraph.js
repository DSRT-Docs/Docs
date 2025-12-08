/**
 * ShaderGraph.js
 * Tiny graph assembler: given nodes and connections, assemble a vertex/fragment shader.
 *
 * This is NOT a full-featured graph editor — it's a straightforward code generator for simple graphs.
 */

import { ShaderGraphNode } from './ShaderGraphNode.js';

export class ShaderGraph {
  constructor() {
    this.nodes = [];
    this.entryNode = null; // typically PBRMaster or Output node
    this.declarations = []; // additional uniform / varying declarations
  }

  addNode(node) {
    this.nodes.push(node);
    return node;
  }

  setEntry(node) {
    this.entryNode = node;
  }

  addDeclaration(src) {
    this.declarations.push(src);
  }

  /**
   * Very simple topological order: nodes in insertion order.
   * Real implementation should topologically sort using connections.
   */
  generateFragmentShader() {
    // header
    const header = [
      '#version 300 es',
      'precision highp float;',
      ''
    ].join('\n');

    const decls = this.declarations.join('\n') + '\n';

    let code = '';
    for (const node of this.nodes) {
      const gen = node.generate();
      code += gen.code + '\n';
    }

    // find output color from entry node
    let finalColor = null;
    if (this.entryNode) {
      const out = this.entryNode.getOutput('color') || null;
      finalColor = out || `${this.entryNode.id}_out`;
    }

    const footer = `out vec4 outColor;\nvoid main() {\n  outColor = ${finalColor || 'vec4(1.0)'};\n}\n`;

    return header + decls + code + footer;
  }

  generateVertexShader() {
    // Simple passthrough vertex shader used by many materials
    return `#version 300 es
    layout(location=0) in vec3 a_position;
    layout(location=1) in vec3 a_normal;
    layout(location=2) in vec2 a_uv;

    uniform mat4 u_model;
    uniform mat4 u_view;
    uniform mat4 u_proj;

    out vec2 v_uv;
    out vec3 v_normal;
    out vec3 v_world;

    void main() {
      v_uv = a_uv;
      v_normal = mat3(u_model) * a_normal;
      vec4 w = u_model * vec4(a_position, 1.0);
      v_world = w.xyz;
      gl_Position = u_proj * u_view * w;
    }`;
  }
}
