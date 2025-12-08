/**
 * LightCulling.js
 * Responsible for culling lights into tiles (Forward+) or clusters (Clustered).
 * Contains CPU implementations; backends may provide GPU alternatives.
 */

export class LightCulling {
  constructor(options = {}) {
    this.tileSize = options.tileSize || 16;

    this.clusterX = options.clusterX || 16;
    this.clusterY = options.clusterY || 9;
    this.clusterZ = options.clusterZ || 24;
  }

  reset() {
    // reset cached values
  }

  /**
   * Cull lights into screen-space tiles (Forward+)
   * @param {Array} lights - array of light objects { position, radius, intensity, type }
   * @param {Camera} camera
   * @param {Object} backend - optional backend to query capabilities
   * @returns {Object[]} clusters per tile -> array of light indices
   */
  cullLights(lights, camera, backend) {
    const width = camera.viewportWidth || (backend && backend.canvasWidth) || 1024;
    const height = camera.viewportHeight || (backend && backend.canvasHeight) || 768;

    const tilesX = Math.ceil(width / this.tileSize);
    const tilesY = Math.ceil(height / this.tileSize);

    const totalTiles = tilesX * tilesY;
    const tileLists = new Array(totalTiles);
    for (let i = 0; i < totalTiles; i++) tileLists[i] = [];

    // For each light, compute screen-space bounds and assign to overlapping tiles
    lights.forEach((light, idx) => {
      // Project light position to screen (NDC) using camera (assume camera.projectPoint exists)
      const ndc = camera.worldToNDC(light.position);
      if (!ndc) return;

      // approximate screen-space radius using view-projection derivative or simple heuristic
      const screenX = Math.floor(((ndc.x * 0.5 + 0.5) * width) / this.tileSize);
      const screenY = Math.floor(((1 - (ndc.y * 0.5 + 0.5)) * height) / this.tileSize);

      // conservative: mark neighboring tiles in small kernel based on radius
      const kernel = 1; // can be computed from light.radius
      for (let dy = -kernel; dy <= kernel; dy++) {
        for (let dx = -kernel; dx <= kernel; dx++) {
          const tx = screenX + dx;
          const ty = screenY + dy;
          if (tx < 0 || ty < 0 || tx >= tilesX || ty >= tilesY) continue;
          tileLists[ty * tilesX + tx].push(idx);
        }
      }
    });

    return {
      tilesX,
      tilesY,
      tileSize: this.tileSize,
      lists: tileLists
    };
  }

  /**
   * Compute 3D clusters for clustered shading (CPU version)
   * @param {Array} lights
   * @param {Camera} camera
   * @param {Object} opts { clusterX, clusterY, clusterZ }
   */
  computeClusters(lights, camera, opts = {}) {
    const clusterX = opts.clusterX || this.clusterX;
    const clusterY = opts.clusterY || this.clusterY;
    const clusterZ = opts.clusterZ || this.clusterZ;

    const clusters = new Array(clusterX * clusterY * clusterZ);
    for (let i = 0; i < clusters.length; i++) clusters[i] = [];

    // Precompute frustum slice planes in view-space (z-slices)
    // We'll transform lights to view-space and map to cluster indices.
    const viewMatrix = camera.viewMatrix;
    const projMatrix = camera.projectionMatrix;
    const invProj = camera.inverseProjectionMatrix; // if available

    // For each light, transform to view space and find overlapping clusters
    lights.forEach((light, idx) => {
      const viewPos = camera.worldToView(light.position);

      // approximate z range in view space
      const zMin = Math.max(viewPos.z - light.radius, camera.near);
      const zMax = Math.min(viewPos.z + light.radius, camera.far);

      if (zMax < camera.near || zMin > camera.far) return;

      // compute cluster z indices
      const zStride = (Math.log(camera.far) - Math.log(camera.near)) / clusterZ;
      const z0 = Math.floor((Math.log(Math.max(zMin, camera.near)) - Math.log(camera.near)) / zStride);
      const z1 = Math.floor((Math.log(Math.max(zMax, camera.near)) - Math.log(camera.near)) / zStride);

      // compute screen bounds of light sphere (projected)
      const ndcPos = camera.viewToNDC(viewPos);
      const rScreen = this._estimateScreenRadius(viewPos.z, light.radius, camera);

      const x0 = Math.floor(((ndcPos.x * 0.5 + 0.5) * camera.viewportWidth) / (camera.viewportWidth / clusterX));
      const x1 = Math.floor((( (ndcPos.x + rScreen) * 0.5 + 0.5) * camera.viewportWidth) / (camera.viewportWidth / clusterX));
      const y0 = Math.floor(((1 - (ndcPos.y * 0.5 + 0.5)) * camera.viewportHeight) / (camera.viewportHeight / clusterY));
      const y1 = Math.floor(((1 - ((ndcPos.y - rScreen) * 0.5 + 0.5)) * camera.viewportHeight) / (camera.viewportHeight / clusterY));

      const xi0 = Math.max(0, Math.min(clusterX - 1, x0));
      const xi1 = Math.max(0, Math.min(clusterX - 1, x1));
      const yi0 = Math.max(0, Math.min(clusterY - 1, y0));
      const yi1 = Math.max(0, Math.min(clusterY - 1, y1));
      const zi0 = Math.max(0, Math.min(clusterZ - 1, z0));
      const zi1 = Math.max(0, Math.min(clusterZ - 1, z1));

      for (let z = zi0; z <= zi1; z++) {
        for (let y = yi0; y <= yi1; y++) {
          for (let x = xi0; x <= xi1; x++) {
            const idxCluster = x + y * clusterX + z * clusterX * clusterY;
            clusters[idxCluster].push(idx);
          }
        }
      }
    });

    return {
      clusters,
      meta: {
        clusterX,
        clusterY,
        clusterZ
      }
    };
  }

  _estimateScreenRadius(viewZ, radius, camera) {
    // approximate: radius / z * projectionScale
    // Use camera fov to estimate projection scale at depth
    const fov = camera.fov || Math.PI / 4;
    const height = camera.viewportHeight || 768;
    const projScale = height / (2 * Math.tan(fov / 2));
    return (radius * projScale) / Math.abs(viewZ);
  }
}
