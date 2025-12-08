import { GraphSerializer } from '../../../src/CORE_ENGINE/MATERIAL_SYSTEM/ShaderGraph/GraphSerializer.js';
import { shaderGraphRegistry } from '../../../src/CORE_ENGINE/MATERIAL_SYSTEM/ShaderGraph/ShaderGraphRegistry.js';

describe('GraphSerializer', () => {
  test('serialize and deserialize roundtrip', () => {
    // create simple nodes
    const a = shaderGraphRegistry.create('TextureSample', { samplerName: 'u_baseColorTex' });
    a.id = 'nodeA';
    a.x = 10; a.y = 20;

    const b = shaderGraphRegistry.create('PBRMaster', {});
    b.id = 'nodeB';
    b.x = 200; b.y = 100;

    const nodes = [a, b];
    const connections = [{ from: 'nodeA', to: 'nodeB', out: 'color', in: 'baseColor' }];

    const json = GraphSerializer.serialize(nodes, connections);
    expect(typeof json).toBe('string');

    const { nodes: loadedNodes, connections: loadedConns } = GraphSerializer.deserialize(json, shaderGraphRegistry);
    expect(Array.isArray(loadedNodes)).toBe(true);
    expect(loadedNodes.length).toBe(2);
    expect(loadedConns.length).toBe(1);
    expect(loadedNodes[0].type).toBeDefined();
  });
});
