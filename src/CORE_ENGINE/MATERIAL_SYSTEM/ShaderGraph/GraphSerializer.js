/**
 * GraphSerializer
 * Save / load shader graphs to simple JSON format.
 */

export class GraphSerializer {
  static serialize(nodes, connections) {
    return JSON.stringify({
      nodes: nodes.map(n => ({
        id: n.id,
        type: n.type,
        x: n.x,
        y: n.y,
        params: n.params
      })),
      connections: connections.map(c => ({
        from: c.from,
        to: c.to,
        out: c.out,
        in: c.in
      }))
    }, null, 2);
  }

  static deserialize(json, nodeRegistry) {
    const obj = typeof json === 'string' ? JSON.parse(json) : json;
    const nodes = obj.nodes.map(n => {
      const node = nodeRegistry.create(n.type, n.params || {});
      node.id = n.id;
      node.x = n.x;
      node.y = n.y;
      return node;
    });
    const connections = obj.connections || [];
    return { nodes, connections };
  }
      }
