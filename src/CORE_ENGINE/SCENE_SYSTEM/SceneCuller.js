import { Frustum } from '../MATH_SYSTEM/frustum/Frustum.js';
import { Matrix4 } from '../MATH_SYSTEM/matrices/Matrix4.js';

export class SceneCuller {
  constructor() {
    this.frustum = new Frustum();
    this.viewProjection = new Matrix4();
    this.stats = {
      total: 0,
      visible: 0,
      culledFrustum: 0,
      culledDistance: 0
    };
  }

  updateCamera(camera) {
    this.viewProjection.multiplyMatrices(camera.projectionMatrix, camera.viewMatrix);
    this.frustum.setFromMatrix(this.viewProjection);
  }

  cull(objects, options = {}) {
    const maxDistance = options.maxDistance ?? Infinity;
    const culled = [];

    this.stats = { total: 0, visible: 0, culledFrustum: 0, culledDistance: 0 };

    for (const obj of objects) {
      this.stats.total++;

      const bp = obj.boundingSphere;
      if (!bp) continue;

      // frustum culling
      if (!this.frustum.intersectsSphere(bp)) {
        this.stats.culledFrustum++;
        continue;
      }

      // distance culling
      if (maxDistance !== Infinity && obj.worldPosition.length() > maxDistance) {
        this.stats.culledDistance++;
        continue;
      }

      this.stats.visible++;
      culled.push(obj);
    }

    return culled;
  }
}
