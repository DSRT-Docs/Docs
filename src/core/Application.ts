import { EventEmitter } from '../utils/EventEmitter';

export class Application extends EventEmitter {
  private canvas: HTMLCanvasElement;
  private isRunning: boolean = false;
  private lastTime: number = 0;

  constructor(canvasId?: string) {
    super();
    
    if (canvasId) {
      const canvas = document.getElementById(canvasId);
      if (!(canvas instanceof HTMLCanvasElement)) {
        throw new Error(`Element with id "${canvasId}" is not a canvas`);
      }
      this.canvas = canvas;
    } else {
      this.canvas = document.createElement('canvas');
      document.body.appendChild(this.canvas);
    }
    
    this.setupCanvas();
  }

  private setupCanvas(): void {
    // Set default canvas style
    this.canvas.style.width = '100%';
    this.canvas.style.height = '100%';
    this.canvas.style.display = 'block';
    
    // Handle resize
    window.addEventListener('resize', () => this.onResize());
    this.onResize();
  }

  private onResize(): void {
    const dpr = window.devicePixelRatio || 1;
    const rect = this.canvas.getBoundingClientRect();
    
    this.canvas.width = rect.width * dpr;
    this.canvas.height = rect.height * dpr;
    
    this.emit('resize', {
      width: this.canvas.width,
      height: this.canvas.height,
      dpr
    });
  }

  getCanvas(): HTMLCanvasElement {
    return this.canvas;
  }

  getContext(contextType: string = 'webgl2'): WebGL2RenderingContext | null {
    return this.canvas.getContext(contextType) as WebGL2RenderingContext;
  }

  start(): void {
    if (this.isRunning) return;
    
    this.isRunning = true;
    this.lastTime = performance.now();
    this.emit('start');
    this.gameLoop();
  }

  stop(): void {
    this.isRunning = false;
    this.emit('stop');
  }

  private gameLoop(): void {
    if (!this.isRunning) return;

    const currentTime = performance.now();
    const deltaTime = (currentTime - this.lastTime) / 1000;
    this.lastTime = currentTime;

    this.emit('update', deltaTime);
    this.emit('render', deltaTime);

    requestAnimationFrame(() => this.gameLoop());
  }

  get isActive(): boolean {
    return this.isRunning;
  }

  destroy(): void {
    this.stop();
    window.removeEventListener('resize', () => this.onResize());
    if (this.canvas.parentNode) {
      this.canvas.parentNode.removeChild(this.canvas);
    }
  }
}
