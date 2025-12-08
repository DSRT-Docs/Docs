import { GraphExecutor } from '../../../src/CORE_ENGINE/MATERIAL_SYSTEM/ShaderGraph/GraphExecutor.js';
import { shaderGraphRegistry } from '../../../src/CORE_ENGINE/MATERIAL_SYSTEM/ShaderGraph/ShaderGraphRegistry.js';

describe('GraphExecutor', () => {
  test('generates a fragment shader string from nodes', () => {
    const a = shaderGraphRegistry.create('TextureSample', { samplerName: 'u_baseColorTex' });
    a.id = 'tex1';
    const b = shaderGraphRegistry.create('PBRMaster', {});
    b.id = 'master1';

    // ensure master outputs exist by generating once
    a.generate(); b.generate();

    const executor = new GraphExecutor({ nodeRegistry: shaderGraphRegistry });
    const fs = executor.generateFragment([a, b], [{ from: a.id, to: b.id }]);

    expect(typeof fs).toBe('string');
    expect(fs).toContain('#version');
    // final output should reference master node id
    expect(fs).toMatch(new RegExp(b.id));
  });

  test('handles missing master by defaulting to vec4(1.0)', () => {
    const node = shaderGraphRegistry.create('TextureSample');
    node.id = 'only';
    const executor = new GraphExecutor({ nodeRegistry: shaderGraphRegistry });
    const fs = executor.generateFragment([node], []);
    expect(fs).toContain('out vec4 outColor;');
    expect(fs).toContain('vec4(1.0)');
  });
});
