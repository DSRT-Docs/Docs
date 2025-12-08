import { Material } from '../../../src/CORE_ENGINE/MATERIAL_SYSTEM/Material.js';

const mockCompiler = {
  compileProgram: jest.fn(async desc => ({ handle: 'PROGRAM', desc }))
};

const mockCache = {
  get: jest.fn(() => null),
  set: jest.fn()
};

describe('Material', () => {
  test('should set and get uniforms', () => {
    const mat = new Material({});
    mat.setUniform('u_color', [1, 0, 0, 1]);
    expect(mat.getUniform('u_color')).toEqual([1, 0, 0, 1]);
  });

  test('should set and remove texture', () => {
    const mat = new Material({});
    mat.setTexture('u_tex', { source: 'tex.jpg' });
    expect(mat.textures.get('u_tex').source).toBe('tex.jpg');

    mat.removeTexture('u_tex');
    expect(mat.textures.has('u_tex')).toBe(false);
  });

  test('should add/remove defines', () => {
    const mat = new Material({});
    mat.setDefine('USE_FOG');
    expect(mat.defines.USE_FOG).toBe(1);

    mat.removeDefine('USE_FOG');
    expect(mat.defines.USE_FOG).toBeUndefined();
  });

  test('compile should call shaderCompiler', async () => {
    const mat = new Material({ name: 'Test' });
    const program = await mat.compile(mockCompiler, mockCache);

    expect(program.handle).toBe('PROGRAM');
    expect(mockCompiler.compileProgram).toHaveBeenCalled();
    expect(mockCache.set).toHaveBeenCalled();
  });
});
