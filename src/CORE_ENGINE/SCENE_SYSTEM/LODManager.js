export class LODManager {
  constructor() {
    this.levels = []; // [{ distance: number, mesh: Mesh }]
  }

  addLevel(distance, mesh) {
    this.levels.push({ distance, mesh });
    this.levels.sort((a, b) => a.distance - b.distance);
  }

  select(cameraPos, objectPos) {
    const dist = cameraPos.distanceTo(objectPos);

    let selected = this.levels[0]?.mesh;
    for (const lvl of this.levels) {
      if (dist > lvl.distance) selected = lvl.mesh;
      else break;
    }

    return selected;
  }
}
