import { shaderGraphRegistry } from '../../../src/CORE_ENGINE/MATERIAL_SYSTEM/ShaderGraph/ShaderGraphRegistry.js';

describe('ShaderGraphRegistry', () => {
  test('lists registered node types', () => {
    const types = shaderGraphRegistry.listTypes();
    expect(Array.isArray(types)).toBe(true);
    expect(types.length).toBeGreaterThan(0);
    expect(types).toContain('TextureSample');
    expect(types).toContain('PBRMaster');
  });

  test('create node returns object with id/type/params and generate()', () => {
    const node = shaderGraphRegistry.create('TextureSample', { samplerName: 'u_test' });
    expect(node).toBeDefined();
    expect(node.type).toBe('TextureSample');
    expect(node.params.samplerName).toBe('u_test');
    expect(typeof node.generate).toBe('function');

    const glsl = node.generate();
    expect(typeof glsl.code).toBe('string');
    expect(glsl.outputs).toBeDefined();
    expect(glsl.outputs.color).toMatch(new RegExp(node.id));
  });

  test('unknown node throws', () => {
    expect(() => shaderGraphRegistry.create('NonExist')).toThrow();
  });
});
