export class BVH {
  constructor(meshes) {
    this.meshes = meshes;
    this.root = this._build(meshes);
  }

  _build(meshes) {
    if (meshes.length === 1) return { leaf: true, mesh: meshes[0], bounds: meshes[0].bounds };

    // compute bounds
    const bounds = this._computeBounds(meshes);

    // choose axis
    const size = {
      x: bounds.max.x - bounds.min.x,
      y: bounds.max.y - bounds.min.y,
      z: bounds.max.z - bounds.min.z
    };

    let axis = 'x';
    if (size.y > size.x && size.y > size.z) axis = 'y';
    if (size.z > size.x && size.z > size.y) axis = 'z';

    // sort
    meshes.sort((a, b) => a.centerWorld[axis] - b.centerWorld[axis]);

    const mid = meshes.length >> 1;
    const left = meshes.slice(0, mid);
    const right = meshes.slice(mid);

    return {
      leaf: false,
      bounds,
      left: this._build(left),
      right: this._build(right)
    };
  }

  intersectFrustum(frustum, out = []) {
    this._frustumTraversal(this.root, frustum, out);
    return out;
  }

  _computeBounds(meshes) {
    const min = { x: Infinity, y: Infinity, z: Infinity };
    const max = { x: -Infinity, y: -Infinity, z: -Infinity };

    for (const m of meshes) {
      const b = m.bounds;
      min.x = Math.min(min.x, b.min.x);
      min.y = Math.min(min.y, b.min.y);
      min.z = Math.min(min.z, b.min.z);

      max.x = Math.max(max.x, b.max.x);
      max.y = Math.max(max.y, b.max.y);
      max.z = Math.max(max.z, b.max.z);
    }

    return { min, max };
  }

  _frustumTraversal(node, frustum, out) {
    if (!frustum.intersectsAABB(node.bounds)) return;

    if (node.leaf) {
      out.push(node.mesh);
      return;
    }

    this._frustumTraversal(node.left, frustum, out);
    this._frustumTraversal(node.right, frustum, out);
  }
}
