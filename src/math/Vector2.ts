// src/math/Vector2.ts
export class Vector2 {
  constructor(public x: number = 0, public y: number = 0) {}

  static get zero(): Vector2 { return new Vector2(0, 0); }
  static get one(): Vector2 { return new Vector2(1, 1); }
  static get up(): Vector2 { return new Vector2(0, 1); }
  static get right(): Vector2 { return new Vector2(1, 0); }

  add(v: Vector2): Vector2 {
    return new Vector2(this.x + v.x, this.y + v.y);
  }

  subtract(v: Vector2): Vector2 {
    return new Vector2(this.x - v.x, this.y - v.y);
  }

  multiply(scalar: number): Vector2 {
    return new Vector2(this.x * scalar, this.y * scalar);
  }

  dot(v: Vector2): number {
    return this.x * v.x + this.y * v.y;
  }

  magnitude(): number {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }

  normalize(): Vector2 {
    const mag = this.magnitude();
    if (mag === 0) return Vector2.zero;
    return new Vector2(this.x / mag, this.y / mag);
  }

  distanceTo(v: Vector2): number {
    return this.subtract(v).magnitude();
  }

  clone(): Vector2 {
    return new Vector2(this.x, this.y);
  }

  toArray(): [number, number] {
    return [this.x, this.y];
  }

  toFloat32Array(): Float32Array {
    return new Float32Array([this.x, this.y]);
  }
}
