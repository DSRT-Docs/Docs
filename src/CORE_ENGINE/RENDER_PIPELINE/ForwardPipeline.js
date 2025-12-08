/**
 * ForwardPipeline.js
 * Simple forward renderer pipeline (opaque -> transparent).
 *
 * Depends on backend providing:
 *   - beginFrame / endFrame
 *   - setViewport, clear, setState
 *   - draw(geometryHandle, materialHandle, instanceCount)
 *
 * This pipeline focuses on correct sorting and simple passes.
 */

import { PipelineBase } from './PipelineBase.js';
import { RenderPassBuilder } from './RenderPassBuilder.js';

export class ForwardPipeline extends PipelineBase {
  constructor(params) {
    super(params);
    this.passBuilder = new RenderPassBuilder();
  }

  async init() {
    // If shaderCompiler/cache provided by outside, keep; else set defaults
    // allocate any per-pipeline UBOs or resources via backend
    if (this.backend.allocateUBO) {
      this.cameraUBO = this.backend.allocateUBO('CameraUBO', 16 * 4 * 4); // example size
    }
  }

  /**
   * Build render list: opaque first (front-to-back), transparent last (back-to-front)
   */
  buildRenderList(scene, camera) {
    const opaque = [];
    const transparent = [];

    scene.traverseVisible((node) => {
      if (!node.renderable) return;
      const mat = node.material;
      if (mat && mat.transparent) {
        transparent.push(node);
      } else {
        opaque.push(node);
      }
    });

    // simple sorting heuristics
    opaque.sort((a, b) => a.material.sortKey - b.material.sortKey || a.distanceToCamera(camera) - b.distanceToCamera(camera));
    transparent.sort((a, b) => b.distanceToCamera(camera) - a.distanceToCamera(camera));

    return { opaque, transparent };
  }

  render(scene, camera) {
    this.backend.beginFrame();

    // Bind camera UBO if available
    if (this.cameraUBO) {
      const cameraData = camera.extractUBO(); // should return ArrayBuffer
      this.bindUBO('CameraUBO', cameraData);
    }

    // Clear
    this.backend.clear(this.options.clearColor || [0, 0, 0, 1], true, true);

    const { opaque, transparent } = this.buildRenderList(scene, camera);

    // Opaque: front-to-back to help early-z
    for (const node of opaque) {
      this._drawNode(node, camera);
    }

    // Transparent: back-to-front
    for (const node of transparent) {
      this._drawNode(node, camera);
    }

    this.backend.endFrame();
  }

  _drawNode(node, camera) {
    const program = node.material.program || null;
    // The backend should accept material & geometry handles
    this.backend.setMaterial(node.material);
    this.backend.setTransform(node.worldMatrix);

    this.backend.draw(node.geometry, node.material, node.instanceCount || 1);

    this.stats.drawCalls++;
    this.stats.triangles += (node.geometry?.triangleCount || 0) * (node.instanceCount || 1);
  }
}
