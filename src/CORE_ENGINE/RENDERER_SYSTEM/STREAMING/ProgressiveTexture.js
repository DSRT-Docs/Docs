export class ProgressiveTexture {
  constructor(url, placeholder, steps, streamingManager) {
    this.url = url;
    this.placeholder = placeholder;
    this.steps = steps;

    this.manager = streamingManager;
    this.levels = [];
    this.currentLevel = 0;

    this.onUpdate = null;
    this.onLevelLoaded = null;
  }

  async load() {
    this.levels[0] = await this.manager.request(this.placeholder, 9999, {
      type: 'image'
    });

    for (let i = 1; i <= this.steps; i++) {
      const mipUrl = `${this.url}?mip=${i}`;

      this.manager
        .request(mipUrl, i, { type: 'image' })
        .then(img => {
          this.levels[i] = img;
          this.currentLevel = Math.max(this.currentLevel, i);

          if (this.onLevelLoaded) {
            this.onLevelLoaded(i, img);
          }

          if (this.onUpdate) {
            this.onUpdate(this.getCurrent());
          }
        })
        .catch(err => {
          console.warn(`Failed to load mip ${i} for ${this.url}`, err);
        });
    }

    return this.levels[0];
  }

  getCurrent() {
    return this.levels[this.currentLevel] || this.levels[0];
  }
}
