/**
 * ForwardPlusPipeline.js
 * Implementation of Forward+ style pipeline:
 *  - screen-space light grid (per-tile light lists)
 *  - use light culling per tile
 *
 * This implementation defers to LightCulling to produce tile lists.
 */

import { PipelineBase } from './PipelineBase.js';
import { LightCulling } from './LightCulling.js';

export class ForwardPlusPipeline extends PipelineBase {
  constructor(params) {
    super(params);
    this.tileSize = params.tileSize || 16;
    this.lightCuller = new LightCulling({ tileSize: this.tileSize });
  }

  async init() {
    // Prepare GPU resources for light grid via backend
    if (this.backend.createTexture) {
      this.lightGridTex = this.backend.createTexture({ width: 1, height: 1, format: 'r32ui' }); // placeholder
    }
  }

  beginFrame(dt) {
    super.beginFrame(dt);
    this.lightCuller.reset();
  }

  render(scene, camera) {
    this.backend.beginFrame();

    // 1) Cull lights into screen tiles
    const lights = scene.getLights();
    const clusters = this.lightCuller.cullLights(lights, camera, this.backend);

    // 2) Upload light grid to GPU (UBO/texture) via backend abstraction
    if (this.backend.uploadLightGrid) {
      this.backend.uploadLightGrid(clusters);
    }

    // 3) Build render list (use ForwardPipeline style)
    const opaque = [];
    const transparent = [];

    scene.traverseVisible(node => {
      if (!node.renderable) return;
      if (node.material && node.material.transparent) transparent.push(node);
      else opaque.push(node);
    });

    // Sort and draw opaque / transparent with light-grid-aware shader
    opaque.sort((a,b) => a.material.sortKey - b.material.sortKey);
    for (const node of opaque) this._drawNode(node, camera, clusters);

    for (const node of transparent) this._drawNode(node, camera, clusters);

    this.backend.endFrame();
    this.stats.clusters = clusters.length;
  }

  _drawNode(node, camera, clusters) {
    // Shader must know to sample light grid (via binding)
    this.backend.setMaterial(node.material);
    this.backend.setTransform(node.worldMatrix);

    // Set per-draw cluster index / screen coords if needed
    this.backend.setPerObjectUBO && this.backend.setPerObjectUBO(node);

    this.backend.draw(node.geometry, node.material, node.instanceCount || 1);

    this.stats.drawCalls++;
    this.stats.triangles += (node.geometry?.triangleCount || 0) * (node.instanceCount || 1);
  }
}
