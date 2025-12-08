export class InstanceBatcher {
  constructor() {
    this.batches = new Map(); // key: materialId|meshId, value: { mesh, material, matrices }
  }

  addInstance(mesh, material, worldMatrix) {
    const key = `${mesh.id}|${material.id}`;
    if (!this.batches.has(key)) {
      this.batches.set(key, {
        mesh,
        material,
        matrices: []
      });
    }

    this.batches.get(key).matrices.push(worldMatrix);
  }

  buildDrawCommands() {
    const commands = [];

    for (const batch of this.batches.values()) {
      commands.push({
        mesh: batch.mesh,
        material: batch.material,
        matrices: batch.matrices
      });
    }

    return commands;
  }

  clear() {
    this.batches.clear();
  }
}
