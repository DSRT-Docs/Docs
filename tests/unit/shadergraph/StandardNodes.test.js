import { shaderGraphRegistry } from '../../../src/CORE_ENGINE/MATERIAL_SYSTEM/ShaderGraph/ShaderGraphRegistry.js';
import { registerStandardNodes } from '../../../src/CORE_ENGINE/MATERIAL_SYSTEM/ShaderGraph/nodes/StandardNodes.js';

describe('StandardNodes', () => {
  beforeAll(() => {
    registerStandardNodes(shaderGraphRegistry);
  });

  test('Time node registered and generates code', () => {
    const n = shaderGraphRegistry.create('Time');
    n.id = 'time1';
    const out = n.generate();
    expect(out.code).toContain('u_time');
    expect(out.outputs.value).toMatch(/time1/);
  });

  test('Sine node works with input', () => {
    const n = shaderGraphRegistry.create('Sine');
    n.id = 'sin1';
    n.inputs = new Map([['in', '0.5']]);
    const { code, outputs } = n.generate();
    expect(code).toContain('sin(');
    expect(outputs.value).toMatch(/sin1/);
  });
});
