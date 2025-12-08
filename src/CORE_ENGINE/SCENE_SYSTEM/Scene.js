import { SceneCuller } from './SceneCuller.js';
import { SceneOctree } from './SceneOctree.js';
import { InstanceBatcher } from './InstanceBatcher.js';

export class Scene {
  constructor() {
    this.objects = [];
    this.culler = new SceneCuller();
    this.batcher = new InstanceBatcher();
    this.octree = null;
  }

  setOctree(bounds) {
    this.octree = new SceneOctree(bounds);
  }

  add(object) {
    this.objects.push(object);
    if (this.octree) this.octree.insert(object);
  }

  gatherForRender(camera) {
    this.culler.updateCamera(camera);

    let visible;
    if (this.octree) {
      const candidates = this.octree.query(this.culler.frustum);
      visible = this.culler.cull(candidates);
    } else {
      visible = this.culler.cull(this.objects);
    }

    this.batcher.clear();

    for (const obj of visible) {
      this.batcher.addInstance(obj.mesh, obj.material, obj.worldMatrix);
    }

    return this.batcher.buildDrawCommands();
  }
}
