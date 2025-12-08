import { Material } from '../../../src/CORE_ENGINE/MATERIAL_SYSTEM/Material.js';
import { MaterialInstance } from '../../../src/CORE_ENGINE/MATERIAL_SYSTEM/MaterialInstance.js';

const mockCompiler = {
  compileProgram: jest.fn(async d => ({ handle: 'INST_PROGRAM', d }))
};
const mockCache = {
  get: jest.fn(() => null),
  set: jest.fn()
};

describe('MaterialInstance', () => {
  let base;

  beforeEach(() => {
    base = new Material({ name: 'BaseMat' });
    base.setUniform('u_color', [1, 1, 1, 1]);
    base.setDefine('USE_FOG', 1);
  });

  test('overrides should override base values', () => {
    const inst = new MaterialInstance(base);
    inst.setUniformOverride('u_color', [0, 0, 0, 1]);

    expect(inst.getUniform('u_color')).toEqual([0, 0, 0, 1]);
  });

  test('buildUniforms should merge correctly', () => {
    const inst = new MaterialInstance(base);
    inst.setUniformOverride('u_color', [0, 1, 0, 1]);

    const u = inst.buildUniforms();
    expect(u.u_color).toEqual([0, 1, 0, 1]);
  });

  test('compile uses merged defines', async () => {
    const inst = new MaterialInstance(base);
    inst.setDefineOverride('USE_EXTRA', 1);

    await inst.compile(mockCompiler, mockCache);

    expect(mockCompiler.compileProgram).toHaveBeenCalled();
    expect(mockCache.set).toHaveBeenCalled();
  });
});
