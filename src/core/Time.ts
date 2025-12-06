export class Time {
  private static instance: Time;
  private startTime: number;
  private lastFrameTime: number;
  private deltaTime: number = 0;
  private elapsedTime: number = 0;
  private frameCount: number = 0;
  private fps: number = 0;
  private fpsUpdateTime: number = 0;

  private constructor() {
    this.startTime = performance.now();
    this.lastFrameTime = this.startTime;
  }

  static getInstance(): Time {
    if (!Time.instance) {
      Time.instance = new Time();
    }
    return Time.instance;
  }

  update(): void {
    const currentTime = performance.now();
    this.deltaTime = (currentTime - this.lastFrameTime) / 1000;
    this.lastFrameTime = currentTime;
    this.elapsedTime = (currentTime - this.startTime) / 1000;
    this.frameCount++;

    // Update FPS every second
    if (currentTime - this.fpsUpdateTime >= 1000) {
      this.fps = this.frameCount;
      this.frameCount = 0;
      this.fpsUpdateTime = currentTime;
    }
  }

  getDeltaTime(): number {
    return this.deltaTime;
  }

  getElapsedTime(): number {
    return this.elapsedTime;
  }

  getFPS(): number {
    return this.fps;
  }

  getNow(): number {
    return performance.now();
  }

  wait(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}
