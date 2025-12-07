/**
 * ColorUtils.js - Color manipulation utilities
 * Priority: MEDIUM
 * Dependencies: math/colour/Colour
 */

// Import Colour module (akan di-load oleh ModuleRegistry)
// Note: Ini akan di-handle oleh dependency system

export const ColorUtils = {
    // ==================== COLOR CONVERSIONS ====================
    
    /**
     * Convert RGB to HSL
     * @param {number} r - Red [0-1]
     * @param {number} g - Green [0-1]
     * @param {number} b - Blue [0-1]
     * @returns {Array} [h, s, l]
     */
    rgbToHsl(r, g, b) {
        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        let h, s, l = (max + min) / 2;
        
        if (max === min) {
            h = s = 0; // achromatic
        } else {
            const d = max - min;
            s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
            
            switch (max) {
                case r: h = (g - b) / d + (g < b ? 6 : 0); break;
                case g: h = (b - r) / d + 2; break;
                case b: h = (r - g) / d + 4; break;
            }
            h /= 6;
        }
        
        return [h, s, l];
    },
    
    /**
     * Convert HSL to RGB
     * @param {number} h - Hue [0-1]
     * @param {number} s - Saturation [0-1]
     * @param {number} l - Lightness [0-1]
     * @returns {Array} [r, g, b]
     */
    hslToRgb(h, s, l) {
        let r, g, b;
        
        if (s === 0) {
            r = g = b = l; // achromatic
        } else {
            const hue2rgb = (p, q, t) => {
                if (t < 0) t += 1;
                if (t > 1) t -= 1;
                if (t < 1/6) return p + (q - p) * 6 * t;
                if (t < 1/2) return q;
                if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
                return p;
            };
            
            const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
            const p = 2 * l - q;
            
            r = hue2rgb(p, q, h + 1/3);
            g = hue2rgb(p, q, h);
            b = hue2rgb(p, q, h - 1/3);
        }
        
        return [r, g, b];
    },
    
    /**
     * Convert RGB to HSV
     * @param {number} r - Red [0-1]
     * @param {number} g - Green [0-1]
     * @param {number} b - Blue [0-1]
     * @returns {Array} [h, s, v]
     */
    rgbToHsv(r, g, b) {
        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        const d = max - min;
        
        let h = 0;
        if (d !== 0) {
            switch (max) {
                case r: h = (g - b) / d + (g < b ? 6 : 0); break;
                case g: h = (b - r) / d + 2; break;
                case b: h = (r - g) / d + 4; break;
            }
            h /= 6;
        }
        
        const s = max === 0 ? 0 : d / max;
        const v = max;
        
        return [h, s, v];
    },
    
    /**
     * Convert HSV to RGB
     * @param {number} h - Hue [0-1]
     * @param {number} s - Saturation [0-1]
     * @param {number} v - Value [0-1]
     * @returns {Array} [r, g, b]
     */
    hsvToRgb(h, s, v) {
        let r, g, b;
        
        const i = Math.floor(h * 6);
        const f = h * 6 - i;
        const p = v * (1 - s);
        const q = v * (1 - f * s);
        const t = v * (1 - (1 - f) * s);
        
        switch (i % 6) {
            case 0: r = v; g = t; b = p; break;
            case 1: r = q; g = v; b = p; break;
            case 2: r = p; g = v; b = t; break;
            case 3: r = p; g = q; b = v; break;
            case 4: r = t; g = p; b = v; break;
            case 5: r = v; g = p; b = q; break;
        }
        
        return [r, g, b];
    },
    
    // ==================== COLOR MANIPULATION ====================
    
    /**
     * Lighten color
     * @param {Array} rgb - RGB array
     * @param {number} amount - Amount to lighten [0-1]
     * @returns {Array} Lightened RGB
     */
    lighten(rgb, amount) {
        const [r, g, b] = rgb;
        return [
            Math.min(1, r + amount),
            Math.min(1, g + amount),
            Math.min(1, b + amount)
        ];
    },
    
    /**
     * Darken color
     * @param {Array} rgb - RGB array
     * @param {number} amount - Amount to darken [0-1]
     * @returns {Array} Darkened RGB
     */
    darken(rgb, amount) {
        const [r, g, b] = rgb;
        return [
            Math.max(0, r - amount),
            Math.max(0, g - amount),
            Math.max(0, b - amount)
        ];
    },
    
    /**
     * Adjust color saturation
     * @param {Array} rgb - RGB array
     * @param {number} factor - Saturation factor
     * @returns {Array} Adjusted RGB
     */
    saturate(rgb, factor) {
        const [h, s, l] = this.rgbToHsl(...rgb);
        const newS = Math.max(0, Math.min(1, s * factor));
        return this.hslToRgb(h, newS, l);
    },
    
    /**
     * Desaturate color
     * @param {Array} rgb - RGB array
     * @param {number} amount - Desaturation amount
     * @returns {Array} Desaturated RGB
     */
    desaturate(rgb, amount) {
        return this.saturate(rgb, 1 - amount);
    },
    
    /**
     * Mix two colors
     * @param {Array} rgb1 - First RGB
     * @param {Array} rgb2 - Second RGB
     * @param {number} weight - Weight of second color [0-1]
     * @returns {Array} Mixed RGB
     */
    mix(rgb1, rgb2, weight = 0.5) {
        const w = weight * 2 - 1;
        const a = 0; // Alpha difference (not used in basic mix)
        
        const w1 = ((w * a === -1 ? w : (w + a) / (1 + w * a)) + 1) / 2;
        const w2 = 1 - w1;
        
        const [r1, g1, b1] = rgb1;
        const [r2, g2, b2] = rgb2;
        
        return [
            r1 * w2 + r2 * w1,
            g1 * w2 + g2 * w1,
            b1 * w2 + b2 * w1
        ];
    },
    
    // ==================== COLOR UTILITIES ====================
    
    /**
     * Calculate luminance (perceived brightness)
     * @param {Array} rgb - RGB array
     * @returns {number} Luminance [0-1]
     */
    luminance(rgb) {
        const [r, g, b] = rgb;
        // Coefficients for sRGB
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    },
    
    /**
     * Calculate contrast ratio between two colors
     * @param {Array} rgb1 - First RGB
     * @param {Array} rgb2 - Second RGB
     * @returns {number} Contrast ratio
     */
    contrastRatio(rgb1, rgb2) {
        const l1 = this.luminance(rgb1);
        const l2 = this.luminance(rgb2);
        
        const lighter = Math.max(l1, l2);
        const darker = Math.min(l1, l2);
        
        return (lighter + 0.05) / (darker + 0.05);
    },
    
    /**
     * Generate complementary color
     * @param {Array} rgb - RGB array
     * @returns {Array} Complementary RGB
     */
    complementary(rgb) {
        const [r, g, b] = rgb;
        return [1 - r, 1 - g, 1 - b];
    },
    
    /**
     * Generate analogous colors
     * @param {Array} rgb - RGB array
     * @param {number} spread - Hue spread in degrees
     * @returns {Array} [left, original, right]
     */
    analogous(rgb, spread = 30) {
        const [h, s, l] = this.rgbToHsl(...rgb);
        const spreadRad = spread * Math.PI / 180;
        
        const left = this.hslToRgb((h - spreadRad) % 1, s, l);
        const right = this.hslToRgb((h + spreadRad) % 1, s, l);
        
        return [left, rgb, right];
    },
    
    /**
     * Generate triadic colors
     * @param {Array} rgb - RGB array
     * @returns {Array} [color1, original, color2]
     */
    triadic(rgb) {
        const [h, s, l] = this.rgbToHsl(...rgb);
        const offset = 1/3;
        
        const color1 = this.hslToRgb((h + offset) % 1, s, l);
        const color2 = this.hslToRgb((h + 2 * offset) % 1, s, l);
        
        return [color1, rgb, color2];
    },
    
    /**
     * Generate tetradic colors
     * @param {Array} rgb - RGB array
     * @returns {Array} [color1, original, color2, color3]
     */
    tetradic(rgb) {
        const [h, s, l] = this.rgbToHsl(...rgb);
        const offset = 0.25;
        
        const color1 = this.hslToRgb((h + offset) % 1, s, l);
        const color2 = this.hslToRgb((h + 2 * offset) % 1, s, l);
        const color3 = this.hslToRgb((h + 3 * offset) % 1, s, l);
        
        return [rgb, color1, color2, color3];
    },
    
    // ==================== COLOR FORMATTING ====================
    
    /**
     * Convert RGB to hex string
     * @param {Array} rgb - RGB array
     * @returns {string} Hex string
     */
    rgbToHex(rgb) {
        const [r, g, b] = rgb;
        const toHex = (c) => {
            const hex = Math.round(c * 255).toString(16);
            return hex.length === 1 ? '0' + hex : hex;
        };
        
        return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
    },
    
    /**
     * Convert hex string to RGB
     * @param {string} hex - Hex string
     * @returns {Array} RGB array
     */
    hexToRgb(hex) {
        hex = hex.replace('#', '');
        
        if (hex.length === 3) {
            hex = hex.split('').map(c => c + c).join('');
        }
        
        const r = parseInt(hex.substring(0, 2), 16) / 255;
        const g = parseInt(hex.substring(2, 4), 16) / 255;
        const b = parseInt(hex.substring(4, 6), 16) / 255;
        
        return [r, g, b];
    },
    
    /**
     * Convert RGB to CSS string
     * @param {Array} rgb - RGB array
     * @returns {string} CSS rgb() string
     */
    rgbToCss(rgb) {
        const [r, g, b] = rgb;
        return `rgb(${Math.round(r * 255)}, ${Math.round(g * 255)}, ${Math.round(b * 255)})`;
    },
    
    /**
     * Convert RGBA to CSS string
     * @param {Array} rgba - RGBA array
     * @returns {string} CSS rgba() string
     */
    rgbaToCss(rgba) {
        const [r, g, b, a] = rgba;
        return `rgba(${Math.round(r * 255)}, ${Math.round(g * 255)}, ${Math.round(b * 255)}, ${a})`;
    },
    
    // ==================== COLOR ANALYSIS ====================
    
    /**
     * Check if color is warm
     * @param {Array} rgb - RGB array
     * @returns {boolean} True if warm color
     */
    isWarm(rgb) {
        const [r, g, b] = rgb;
        return r > b && r > g;
    },
    
    /**
     * Check if color is cool
     * @param {Array} rgb - RGB array
     * @returns {boolean} True if cool color
     */
    isCool(rgb) {
        const [r, g, b] = rgb;
        return b > r && b > g;
    },
    
    /**
     * Calculate color temperature in Kelvin
     * @param {Array} rgb - RGB array
     * @returns {number} Temperature in Kelvin
     */
    colorTemperature(rgb) {
        const [r, g, b] = rgb;
        
        // Convert to XYZ
        const x = 0.4124564 * r + 0.3575761 * g + 0.1804375 * b;
        const y = 0.2126729 * r + 0.7151522 * g + 0.0721750 * b;
        const z = 0.0193339 * r + 0.1191920 * g + 0.9503041 * b;
        
        // Convert to xy
        const sum = x + y + z;
        const xc = x / sum;
        const yc = y / sum;
        
        // Calculate CCT
        const n = (xc - 0.3320) / (0.1858 - yc);
        return 449 * Math.pow(n, 3) + 3525 * Math.pow(n, 2) + 6823.3 * n + 5520.33;
    },
    
    // ==================== COLOR GENERATION ====================
    
    /**
     * Generate random color
     * @param {number} saturation - Saturation [0-1]
     * @param {number} lightness - Lightness [0-1]
     * @returns {Array} Random RGB
     */
    randomColor(saturation = 0.7, lightness = 0.5) {
        const h = Math.random();
        return this.hslToRgb(h, saturation, lightness);
    },
    
    /**
     * Generate gradient between two colors
     * @param {Array} rgb1 - Start RGB
     * @param {Array} rgb2 - End RGB
     * @param {number} steps - Number of steps
     * @returns {Array} Array of RGB arrays
     */
    gradient(rgb1, rgb2, steps = 10) {
        const gradient = [];
        for (let i = 0; i < steps; i++) {
            const t = i / (steps - 1);
            const r = rgb1[0] * (1 - t) + rgb2[0] * t;
            const g = rgb1[1] * (1 - t) + rgb2[1] * t;
            const b = rgb1[2] * (1 - t) + rgb2[2] * t;
            gradient.push([r, g, b]);
        }
        return gradient;
    },
    
    /**
     * Generate color palette
     * @param {Array} baseColor - Base RGB
     * @param {number} count - Number of colors
     * @param {string} type - Palette type ('analogous', 'triadic', 'complementary')
     * @returns {Array} Color palette
     */
    generatePalette(baseColor, count = 5, type = 'analogous') {
        const palette = [baseColor];
        
        switch (type) {
            case 'analogous':
                const analogous = this.analogous(baseColor, 30);
                palette.push(...analogous.slice(0, count - 1));
                break;
                
            case 'triadic':
                const triadic = this.triadic(baseColor);
                palette.push(...triadic.slice(0, count - 1));
                break;
                
            case 'complementary':
                palette.push(this.complementary(baseColor));
                break;
                
            case 'monochromatic':
                for (let i = 1; i < count; i++) {
                    const t = i / count;
                    palette.push(this.lighten(baseColor, t * 0.3));
                }
                break;
        }
        
        return palette.slice(0, count);
    }
};

export default ColorUtils;
