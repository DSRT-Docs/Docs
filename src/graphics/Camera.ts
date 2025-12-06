// src/graphics/Camera.ts
import { Matrix4 } from '../math/Matrix4';
import { Vector3 } from '../math/Vector3';

export class Camera {
  protected projectionMatrix: Matrix4;
  protected viewMatrix: Matrix4;
  
  position: Vector3;
  target: Vector3;
  up: Vector3;

  constructor() {
    this.projectionMatrix = new Matrix4();
    this.viewMatrix = new Matrix4();
    this.position = new Vector3(0, 0, 5);
    this.target = new Vector3(0, 0, 0);
    this.up = new Vector3(0, 1, 0);
    this.updateViewMatrix();
  }

  updateViewMatrix(): void {
    // LookAt matrix calculation
    const zAxis = this.position.subtract(this.target).normalize();
    const xAxis = this.up.cross(zAxis).normalize();
    const yAxis = zAxis.cross(xAxis);

    this.viewMatrix = new Matrix4();
    this.viewMatrix.elements[0] = xAxis.x;
    this.viewMatrix.elements[1] = yAxis.x;
    this.viewMatrix.elements[2] = zAxis.x;
    this.viewMatrix.elements[4] = xAxis.y;
    this.viewMatrix.elements[5] = yAxis.y;
    this.viewMatrix.elements[6] = zAxis.y;
    this.viewMatrix.elements[8] = xAxis.z;
    this.viewMatrix.elements[9] = yAxis.z;
    this.viewMatrix.elements[10] = zAxis.z;
    this.viewMatrix.elements[12] = -xAxis.dot(this.position);
    this.viewMatrix.elements[13] = -yAxis.dot(this.position);
    this.viewMatrix.elements[14] = -zAxis.dot(this.position);
  }

  getViewMatrix(): Float32Array {
    return this.viewMatrix.toFloat32Array();
  }

  getProjectionMatrix(): Float32Array {
    return this.projectionMatrix.toFloat32Array();
  }

  getViewProjectionMatrix(): Float32Array {
    return this.projectionMatrix.multiply(this.viewMatrix).toFloat32Array();
  }
}

export class PerspectiveCamera extends Camera {
  constructor(fov: number = 60, aspect: number = 1, near: number = 0.1, far: number = 1000) {
    super();
    this.projectionMatrix = Matrix4.perspective(fov, aspect, near, far);
  }
}

export class OrthographicCamera extends Camera {
  constructor(
    left: number = -1,
    right: number = 1,
    bottom: number = -1,
    top: number = 1,
    near: number = 0.1,
    far: number = 1000
  ) {
    super();
    this.projectionMatrix = Matrix4.orthographic(left, right, bottom, top, near, far);
  }
}
