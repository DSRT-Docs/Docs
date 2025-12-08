import { PBRMaterial } from '../../../src/CORE_ENGINE/MATERIAL_SYSTEM/PBRMaterial.js';

describe('PBRMaterial', () => {
  test('should set basic pbr uniforms', () => {
    const mat = new PBRMaterial({
      baseColor: [0.5, 0.5, 0.5, 1],
      metallic: 0.8,
      roughness: 0.2
    });

    expect(mat.getUniform('u_baseColor')).toEqual([0.5, 0.5, 0.5, 1]);
    expect(mat.getUniform('u_metallic')).toBe(0.8);
    expect(mat.getUniform('u_roughness')).toBe(0.2);
  });

  test('should auto-set defines based on provided textures', () => {
    const mat = new PBRMaterial({
      baseColorTexture: { source: 'tex.png' },
      normalTexture: { source: 'nrm.png' }
    });

    expect(mat.defines.USE_BASECOLORMAP).toBe(1);
    expect(mat.defines.USE_NORMAL_MAP).toBe(1);
  });

  test('default fragment shader contains PBR structure', () => {
    const mat = new PBRMaterial();
    const fs = mat.getDefaultFragmentShader();

    expect(fs).toContain('u_baseColor');
    expect(fs).toContain('u_metallic');
    expect(fs).toContain('u_roughness');
  });
});
