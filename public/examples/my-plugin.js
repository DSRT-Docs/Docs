// my-plugin.js
export default function MyDSRTPlugin(DSRT) {
    console.log('Loading My Plugin...');
    
    // Extend DSRT with new functionality
    DSRT.MyPlugin = {
        /**
         * Create a custom shape
         */
        createCustomShape(options = {}) {
            // Custom implementation
            const geometry = new DSRT.BufferGeometry();
            const material = new DSRT.BasicMaterial({
                color: options.color || 0xff00ff
            });
            
            return new DSRT.Mesh(geometry, material);
        },
        
        /**
         * Special effect
         */
        createSpecialEffect() {
            // Effect implementation
            console.log('Special effect created!');
        }
    };
    
    // Add helper methods to existing classes
    DSRT.Mesh.prototype.pulse = function(speed = 1) {
        const originalScale = this.scale.clone();
        let time = 0;
        
        this.userData.pulseUpdate = (delta) => {
            time += delta * speed;
            const scale = 1 + Math.sin(time) * 0.1;
            this.scale.copy(originalScale).multiplyScalar(scale);
        };
        
        return this;
    };
    
    console.log('✅ My Plugin loaded');
}

// Using the plugin
import DSRT from './DSRT.js';
import MyDSRTPlugin from './my-plugin.js';

// Initialize DSRT
const app = await DSRT.init({ container: '#app' });

// Use the plugin
DSRT.use('MyPlugin', MyDSRTPlugin);

// Now you can use plugin features
const customShape = DSRT.MyPlugin.createCustomShape({ color: 0xff00ff });
app.add(customShape);

// Use the extended Mesh method
const cube = DSRT.createCube();
cube.pulse(2); // Make it pulse
app.add(cube);
