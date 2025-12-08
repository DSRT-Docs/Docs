export class SceneOctree {
  constructor(bounds, depth = 0, maxDepth = 8, maxObjects = 8) {
    this.bounds = bounds; // AABB { min, max }
    this.depth = depth;
    this.maxDepth = maxDepth;
    this.maxObjects = maxObjects;

    this.objects = [];
    this.children = null; // 8 nodes
  }

  insert(object) {
    if (this.children) {
      const index = this._computeChildIndex(object.worldPosition);
      this.children[index].insert(object);
      return;
    }

    this.objects.push(object);

    if (this.objects.length > this.maxObjects && this.depth < this.maxDepth) {
      this._split();
    }
  }

  query(frustum, result = []) {
    if (!frustum.intersectsAABB(this.bounds)) return result;

    if (this.children) {
      for (const child of this.children) child.query(frustum, result);
    } else {
      for (const obj of this.objects) {
        if (frustum.intersectsSphere(obj.boundingSphere)) {
          result.push(obj);
        }
      }
    }

    return result;
  }

  _computeChildIndex(pos) {
    const cx = (pos.x > (this.bounds.min.x + this.bounds.max.x) * 0.5) ? 1 : 0;
    const cy = (pos.y > (this.bounds.min.y + this.bounds.max.y) * 0.5) ? 1 : 0;
    const cz = (pos.z > (this.bounds.min.z + this.bounds.max.z) * 0.5) ? 1 : 0;
    return cx + cy * 2 + cz * 4;
  }

  _split() {
    this.children = [];

    for (let i = 0; i < 8; i++) {
      const bounds = this._subdivide(i);
      this.children[i] = new SceneOctree(bounds, this.depth + 1, this.maxDepth, this.maxObjects);
    }

    // redistribute
    for (const obj of this.objects) {
      const index = this._computeChildIndex(obj.worldPosition);
      this.children[index].insert(obj);
    }

    this.objects = [];
  }

  _subdivide(index) {
    const { min, max } = this.bounds;
    const cx = (min.x + max.x) * 0.5;
    const cy = (min.y + max.y) * 0.5;
    const cz = (min.z + max.z) * 0.5;

    return {
      min: {
        x: (index & 1) ? cx : min.x,
        y: (index & 2) ? cy : min.y,
        z: (index & 4) ? cz : min.z,
      },
      max: {
        x: (index & 1) ? max.x : cx,
        y: (index & 2) ? max.y : cy,
        z: (index & 4) ? max.z : cz,
      }
    };
  }
                         }
