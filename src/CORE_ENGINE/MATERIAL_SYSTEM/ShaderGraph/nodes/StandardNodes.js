/**
 * StandardNodes - higher-level composite nodes for shader graphs
 */

export function registerStandardNodes(registry) {
  registry.register('Time', (node) => {
    const out = `${node.id}_time`;
    const code = `float ${out} = u_time;`;
    node.outputs = { value: out };
    return { code, outputs: node.outputs };
  });

  registry.register('Sine', (node) => {
    const inVar = node.inputs?.get('in') || '0.0';
    const out = `${node.id}_sine`;
    const code = `float ${out} = sin(${inVar});`;
    node.outputs = { value: out };
    return { code, outputs: node.outputs };
  });
                    }
