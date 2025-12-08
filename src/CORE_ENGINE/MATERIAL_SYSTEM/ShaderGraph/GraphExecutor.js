/**
 * GraphExecutor
 * Given nodes + connections, generate a fragment shader string.
 * This simple executor assumes nodes are in insertion/topological order.
 */

export class GraphExecutor {
  constructor({ nodeRegistry } = {}) {
    this.nodeRegistry = nodeRegistry;
  }

  generateFragment(nodes, connections) {
    // 1) generate code for nodes
    const codeSections = [];
    const outputMap = new Map(); // nodeId.outputName -> varName

    for (const node of nodes) {
      const gen = this.nodeRegistry.generateNodeGLSL(node);
      codeSections.push(gen);
    }

    // 2) assemble main by wiring outputs to PBRMaster input if present
    const master = nodes.find(n => n.type === 'PBRMaster');
    let finalColorVar = null;
    if (master) {
      finalColorVar = master.outputs?.color || `${master.id}_out`;
    }

    const header = ['#version 300 es', 'precision highp float;', ''].join('\\n');
    const body = codeSections.join('\\n\\n');
    const footer = `\\nout vec4 outColor;\\nvoid main() {\\n  outColor = ${finalColorVar || 'vec4(1.0)'};\\n}`;

    return header + body + footer;
  }
}
