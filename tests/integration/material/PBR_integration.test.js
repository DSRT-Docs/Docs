import { PBRMaterial } from '../../../src/CORE_ENGINE/MATERIAL_SYSTEM/PBRMaterial.js';
import { TextureSampler } from '../../../src/CORE_ENGINE/MATERIAL_SYSTEM/TextureSampler.js';

const mockCompiler = {
  compileProgram: jest.fn(async d => ({ handle: 'PBR_PROGRAM', d }))
};
const mockCache = { get: () => null, set: () => {} };
const mockBackend = { createTextureFromSource: async () => ({}) };

describe('PBRMaterial integration', () => {
  test('compile + texture load', async () => {
    const mat = new PBRMaterial({
      baseColorTexture: { source: 'color.png' },
      normalTexture: { source: 'normal.png' }
    });

    const sampler = new TextureSampler(mockBackend);

    const tex1 = await sampler.get(mat.getTexture('u_baseColorTex'));
    const tex2 = await sampler.get(mat.getTexture('u_normalTex'));

    expect(tex1).toBeDefined();
    expect(tex2).toBeDefined();

    const program = await mat.compile(mockCompiler, mockCache);

    expect(program.handle).toBe('PBR_PROGRAM');
  });
});
