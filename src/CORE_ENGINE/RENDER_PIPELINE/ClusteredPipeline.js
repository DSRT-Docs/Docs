/**
 * ClusteredPipeline.js
 * Clustered forward shading: subdivide view frustum into 3D clusters (x,y,z slices)
 * Each cluster stores a list of influencing lights (SSBO/texture). This allows
 * many lights while keeping per-fragment shading efficient.
 *
 * This module computes clusters (on CPU or GPU) and provides interface for
 * backend to upload cluster light lists.
 */

import { PipelineBase } from './PipelineBase.js';
import { LightCulling } from './LightCulling.js';

export class ClusteredPipeline extends PipelineBase {
  constructor(params) {
    super(params);
    this.clusterX = params.clusterX || 16;
    this.clusterY = params.clusterY || 9;
    this.clusterZ = params.clusterZ || 24;
    this.lightCuller = new LightCulling({
      clusterX: this.clusterX,
      clusterY: this.clusterY,
      clusterZ: this.clusterZ
    });
  }

  async init() {
    // allocate cluster buffers via backend if possible
    if (this.backend.createBuffer) {
      this.clusterBuffer = this.backend.createBuffer({ size: this.clusterX * this.clusterY * this.clusterZ * 4 });
    }
  }

  render(scene, camera) {
    this.backend.beginFrame();

    const lights = scene.getLights();
    // compute clusters: returns structure { clusters: [...], metadata: {...} }
    const clusterResult = this.lightCuller.computeClusters(lights, camera, {
      clusterX: this.clusterX,
      clusterY: this.clusterY,
      clusterZ: this.clusterZ,
      backend: this.backend
    });

    // Upload clusters (SSBO/texture)
    if (this.backend.uploadClusters) {
      this.backend.uploadClusters(clusterResult);
    }

    // Draw using clustered lighting
    scene.traverseVisible(node => {
      if (!node.renderable) return;
      this.backend.setMaterial(node.material);
      this.backend.setTransform(node.worldMatrix);
      this.backend.draw(node.geometry, node.material, node.instanceCount || 1);
      this.stats.drawCalls++;
      this.stats.triangles += (node.geometry?.triangleCount || 0) * (node.instanceCount || 1);
    });

    this.backend.endFrame();
    this.stats.clusters = this.clusterX * this.clusterY * this.clusterZ;
  }
}
