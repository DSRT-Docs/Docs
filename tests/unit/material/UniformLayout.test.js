import { UniformLayout } from '../../../src/CORE_ENGINE/MATERIAL_SYSTEM/UniformLayout.js';

describe('UniformLayout', () => {
  test('should pack float/vec3/mat4 correctly', () => {
    const layout = new UniformLayout({
      u_float: 'float',
      u_vec3: 'vec3',
      u_mat: 'mat4'
    });

    const buffer = layout.pack({
      u_float: 5.0,
      u_vec3: [1, 2, 3],
      u_mat: new Array(16).fill(1)
    });

    const f32 = new Float32Array(buffer);

    expect(f32.includes(5.0)).toBe(true);
    expect(f32.includes(3)).toBe(true);
    expect(f32.filter(v => v === 1).length).toBe(16);
  });

  test('sizeBytes should match schema sizes', () => {
    const layout = new UniformLayout({ u_vec4: 'vec4', u_float: 'float' });
    expect(layout.sizeBytes).toBeGreaterThan(16);
  });
});
