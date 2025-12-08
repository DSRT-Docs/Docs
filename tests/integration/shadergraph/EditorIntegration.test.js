/**
 * Integration test: ensure editor flow (registry -> executor -> produce shader string)
 * This test does not run React UI; it emulates basic node creation & export flow.
 */

import { shaderGraphRegistry } from '../../../src/CORE_ENGINE/MATERIAL_SYSTEM/ShaderGraph/ShaderGraphRegistry.js';
import { GraphExecutor } from '../../../src/CORE_ENGINE/MATERIAL_SYSTEM/ShaderGraph/GraphExecutor.js';

describe('ShaderGraph Editor integration', () => {
  test('exported shader contains expected nodes', () => {
    const tex = shaderGraphRegistry.create('TextureSample', { samplerName: 'u_baseColorTex' });
    tex.id = 'texX';
    const master = shaderGraphRegistry.create('PBRMaster', {});
    master.id = 'masterX';

    tex.generate(); master.generate();

    const executor = new GraphExecutor({ nodeRegistry: shaderGraphRegistry });
    const glsl = executor.generateFragment([tex, master], [{ from: tex.id, to: master.id }]);

    expect(glsl).toContain('texture(');
    expect(glsl).toContain(master.id);
  });
});
