// src/math/Matrix4.ts
export class Matrix4 {
  private elements: Float32Array;

  constructor() {
    this.elements = new Float32Array(16);
    this.identity();
  }

  static identity(): Matrix4 {
    const m = new Matrix4();
    m.identity();
    return m;
  }

  static perspective(fov: number, aspect: number, near: number, far: number): Matrix4 {
    const m = new Matrix4();
    const f = 1.0 / Math.tan(fov * Math.PI / 360);
    const rangeInv = 1.0 / (near - far);

    m.elements[0] = f / aspect;
    m.elements[5] = f;
    m.elements[10] = (far + near) * rangeInv;
    m.elements[11] = -1;
    m.elements[14] = 2 * far * near * rangeInv;
    m.elements[15] = 0;

    return m;
  }

  static orthographic(left: number, right: number, bottom: number, top: number, near: number, far: number): Matrix4 {
    const m = new Matrix4();
    
    m.elements[0] = 2 / (right - left);
    m.elements[5] = 2 / (top - bottom);
    m.elements[10] = -2 / (far - near);
    m.elements[12] = -(right + left) / (right - left);
    m.elements[13] = -(top + bottom) / (top - bottom);
    m.elements[14] = -(far + near) / (far - near);
    m.elements[15] = 1;

    return m;
  }

  identity(): Matrix4 {
    this.elements.set([
      1, 0, 0, 0,
      0, 1, 0, 0,
      0, 0, 1, 0,
      0, 0, 0, 1
    ]);
    return this;
  }

  multiply(m: Matrix4): Matrix4 {
    const result = new Matrix4();
    const a = this.elements;
    const b = m.elements;
    const out = result.elements;

    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 4; j++) {
        out[i * 4 + j] = 0;
        for (let k = 0; k < 4; k++) {
          out[i * 4 + j] += a[i * 4 + k] * b[k * 4 + j];
        }
      }
    }

    return result;
  }

  translate(x: number, y: number, z: number): Matrix4 {
    const translation = new Matrix4();
    translation.elements[12] = x;
    translation.elements[13] = y;
    translation.elements[14] = z;
    return this.multiply(translation);
  }

  rotateX(angle: number): Matrix4 {
    const c = Math.cos(angle);
    const s = Math.sin(angle);
    const rotation = new Matrix4();
    
    rotation.elements[5] = c;
    rotation.elements[6] = s;
    rotation.elements[9] = -s;
    rotation.elements[10] = c;
    
    return this.multiply(rotation);
  }

  toFloat32Array(): Float32Array {
    return this.elements;
  }

  clone(): Matrix4 {
    const m = new Matrix4();
    m.elements.set(this.elements);
    return m;
  }
}
