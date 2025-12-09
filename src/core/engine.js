/**
 * DSRT Engine Core
 */
export class Engine {
    constructor(config = {}) {
        this.config = config;
        this.scenes = new Map();
        this.isRunning = false;
    }
    
    start() {
        this.isRunning = true;
        console.log('🎮 Engine started!');
    }
    
    stop() {
        this.isRunning = false;
        console.log('🛑 Engine stopped!');
    }
}
