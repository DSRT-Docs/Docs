/**
 * MathHelpers.js - Mathematical helper functions
 * Priority: CRITICAL
 * Dependencies: None
 */

export const MathHelpers = {
    // ==================== CONSTANTS ====================
    DEG2RAD: Math.PI / 180,
    RAD2DEG: 180 / Math.PI,
    EPSILON: 1e-6,
    TWO_PI: Math.PI * 2,
    HALF_PI: Math.PI / 2,
    QUARTER_PI: Math.PI / 4,
    
    // ==================== ANGLE CONVERSIONS ====================
    
    /**
     * Convert degrees to radians
     * @param {number} degrees - Angle in degrees
     * @returns {number} Angle in radians
     */
    degToRad(degrees) {
        return degrees * this.DEG2RAD;
    },
    
    /**
     * Convert radians to degrees
     * @param {number} radians - Angle in radians
     * @returns {number} Angle in degrees
     */
    radToDeg(radians) {
        return radians * this.RAD2DEG;
    },
    
    /**
     * Normalize angle to [0, 2π) range
     * @param {number} angle - Angle in radians
     * @returns {number} Normalized angle
     */
    normalizeAngle(angle) {
        angle = angle % this.TWO_PI;
        if (angle < 0) angle += this.TWO_PI;
        return angle;
    },
    
    /**
     * Normalize angle to [-π, π] range
     * @param {number} angle - Angle in radians
     * @returns {number} Normalized angle
     */
    normalizeAngleSigned(angle) {
        angle = this.normalizeAngle(angle);
        if (angle > Math.PI) angle -= this.TWO_PI;
        return angle;
    },
    
    // ==================== CLAMPING & LERPING ====================
    
    /**
     * Clamp value between min and max
     * @param {number} value - Value to clamp
     * @param {number} min - Minimum value
     * @param {number} max - Maximum value
     * @returns {number} Clamped value
     */
    clamp(value, min, max) {
        return Math.max(min, Math.min(max, value));
    },
    
    /**
     * Linear interpolation
     * @param {number} a - Start value
     * @param {number} b - End value
     * @param {number} t - Interpolation factor [0, 1]
     * @returns {number} Interpolated value
     */
    lerp(a, b, t) {
        return a + (b - a) * t;
    },
    
    /**
     * Inverse linear interpolation
     * @param {number} a - Start value
     * @param {number} b - End value
     * @param {number} value - Value between a and b
     * @returns {number} Interpolation factor
     */
    inverseLerp(a, b, value) {
        return (value - a) / (b - a);
    },
    
    /**
     * Smooth step interpolation
     * @param {number} a - Start value
     * @param {number} b - End value
     * @param {number} t - Interpolation factor
     * @returns {number} Smoothly interpolated value
     */
    smoothStep(a, b, t) {
        t = this.clamp((t - a) / (b - a), 0, 1);
        return t * t * (3 - 2 * t);
    },
    
    /**
     * Smoother step interpolation
     * @param {number} a - Start value
     * @param {number} b - End value
     * @param {number} t - Interpolation factor
     * @returns {number} More smoothly interpolated value
     */
    smootherStep(a, b, t) {
        t = this.clamp((t - a) / (b - a), 0, 1);
        return t * t * t * (t * (t * 6 - 15) + 10);
    },
    
    // ==================== COMPARISON UTILITIES ====================
    
    /**
     * Check if two numbers are approximately equal
     * @param {number} a - First number
     * @param {number} b - Second number
     * @param {number} epsilon - Tolerance (default: EPSILON)
     * @returns {boolean} True if approximately equal
     */
    approxEqual(a, b, epsilon = this.EPSILON) {
        return Math.abs(a - b) <= epsilon;
    },
    
    /**
     * Check if number is approximately zero
     * @param {number} value - Value to check
     * @param {number} epsilon - Tolerance (default: EPSILON)
     * @returns {boolean} True if approximately zero
     */
    approxZero(value, epsilon = this.EPSILON) {
        return Math.abs(value) <= epsilon;
    },
    
    /**
     * Compare two numbers with tolerance
     * @param {number} a - First number
     * @param {number} b - Second number
     * @param {number} epsilon - Tolerance
     * @returns {number} -1 if a < b, 1 if a > b, 0 if equal
     */
    compare(a, b, epsilon = this.EPSILON) {
        if (Math.abs(a - b) <= epsilon) return 0;
        return a < b ? -1 : 1;
    },
    
    // ==================== ROUNDING UTILITIES ====================
    
    /**
     * Round to nearest multiple
     * @param {number} value - Value to round
     * @param {number} multiple - Multiple to round to
     * @returns {number} Rounded value
     */
    roundToNearest(value, multiple) {
        return Math.round(value / multiple) * multiple;
    },
    
    /**
     * Floor to nearest multiple
     * @param {number} value - Value to floor
     * @param {number} multiple - Multiple to floor to
     * @returns {number} Floored value
     */
    floorToNearest(value, multiple) {
        return Math.floor(value / multiple) * multiple;
    },
    
    /**
     * Ceil to nearest multiple
     * @param {number} value - Value to ceil
     * @param {number} multiple - Multiple to ceil to
     * @returns {number} Ceiled value
     */
    ceilToNearest(value, multiple) {
        return Math.ceil(value / multiple) * multiple;
    },
    
    /**
     * Round to specified decimal places
     * @param {number} value - Value to round
     * @param {number} decimals - Number of decimal places
     * @returns {number} Rounded value
     */
    roundToDecimals(value, decimals) {
        const factor = Math.pow(10, decimals);
        return Math.round(value * factor) / factor;
    },
    
    // ==================== MAPPING UTILITIES ====================
    
    /**
     * Map value from one range to another
     * @param {number} value - Value to map
     * @param {number} inMin - Input minimum
     * @param {number} inMax - Input maximum
     * @param {number} outMin - Output minimum
     * @param {number} outMax - Output maximum
     * @param {boolean} clampResult - Whether to clamp output
     * @returns {number} Mapped value
     */
    map(value, inMin, inMax, outMin, outMax, clampResult = false) {
        const t = (value - inMin) / (inMax - inMin);
        let result = outMin + t * (outMax - outMin);
        
        if (clampResult) {
            result = this.clamp(result, outMin, outMax);
        }
        
        return result;
    },
    
    /**
     * Map value from [0, 1] to [outMin, outMax]
     * @param {number} t - Normalized value [0, 1]
     * @param {number} outMin - Output minimum
     * @param {number} outMax - Output maximum
     * @returns {number} Mapped value
     */
    fromNormalized(t, outMin, outMax) {
        return outMin + t * (outMax - outMin);
    },
    
    /**
     * Map value to [0, 1] range
     * @param {number} value - Value to normalize
     * @param {number} inMin - Input minimum
     * @param {number} inMax - Input maximum
     * @returns {number} Normalized value [0, 1]
     */
    toNormalized(value, inMin, inMax) {
        return (value - inMin) / (inMax - inMin);
    },
    
    // ==================== TRIGONOMETRY UTILITIES ====================
    
    /**
     * Safe sine with angle normalization
     * @param {number} angle - Angle in radians
     * @returns {number} Sine value
     */
    sin(angle) {
        return Math.sin(this.normalizeAngle(angle));
    },
    
    /**
     * Safe cosine with angle normalization
     * @param {number} angle - Angle in radians
     * @returns {number} Cosine value
     */
    cos(angle) {
        return Math.cos(this.normalizeAngle(angle));
    },
    
    /**
     * Safe tangent with angle normalization
     * @param {number} angle - Angle in radians
     * @returns {number} Tangent value
     */
    tan(angle) {
        return Math.tan(this.normalizeAngle(angle));
    },
    
    /**
     * Calculate angle between two points
     * @param {number} x1 - First point x
     * @param {number} y1 - First point y
     * @param {number} x2 - Second point x
     * @param {number} y2 - Second point y
     * @returns {number} Angle in radians
     */
    angleBetween(x1, y1, x2, y2) {
        return Math.atan2(y2 - y1, x2 - x1);
    },
    
    /**
     * Calculate distance between two points
     * @param {number} x1 - First point x
     * @param {number} y1 - First point y
     * @param {number} x2 - Second point x
     * @param {number} y2 - Second point y
     * @returns {number} Distance
     */
    distance(x1, y1, x2, y2) {
        const dx = x2 - x1;
        const dy = y2 - y1;
        return Math.sqrt(dx * dx + dy * dy);
    },
    
    // ==================== RANDOM UTILITIES ====================
    
    /**
     * Generate random float in range [min, max]
     * @param {number} min - Minimum value
     * @param {number} max - Maximum value
     * @returns {number} Random float
     */
    randomFloat(min, max) {
        return Math.random() * (max - min) + min;
    },
    
    /**
     * Generate random integer in range [min, max]
     * @param {number} min - Minimum value (inclusive)
     * @param {number} max - Maximum value (inclusive)
     * @returns {number} Random integer
     */
    randomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    },
    
    /**
     * Generate random boolean
     * @param {number} probability - Probability of true (default: 0.5)
     * @returns {boolean} Random boolean
     */
    randomBool(probability = 0.5) {
        return Math.random() < probability;
    },
    
    /**
     * Generate random sign (-1 or 1)
     * @returns {number} Random sign
     */
    randomSign() {
        return Math.random() < 0.5 ? -1 : 1;
    },
    
    /**
     * Generate random element from array
     * @param {Array} array - Array to pick from
     * @returns {any} Random element
     */
    randomElement(array) {
        return array[Math.floor(Math.random() * array.length)];
    },
    
    // ==================== INTERPOLATION UTILITIES ====================
    
    /**
     * Cubic interpolation
     * @param {number} a - Start value
     * @param {number} b - End value
     * @param {number} t - Interpolation factor [0, 1]
     * @returns {number} Interpolated value
     */
    cubicInterpolate(a, b, t) {
        const t2 = t * t;
        const t3 = t2 * t;
        return a * (2 * t3 - 3 * t2 + 1) + b * (-2 * t3 + 3 * t2);
    },
    
    /**
     * Cosine interpolation
     * @param {number} a - Start value
     * @param {number} b - End value
     * @param {number} t - Interpolation factor [0, 1]
     * @returns {number} Interpolated value
     */
    cosineInterpolate(a, b, t) {
        const t2 = (1 - Math.cos(t * Math.PI)) / 2;
        return a * (1 - t2) + b * t2;
    },
    
    // ==================== MATH OPERATIONS ====================
    
    /**
     * Safe division (returns 0 if denominator is 0)
     * @param {number} numerator - Numerator
     * @param {number} denominator - Denominator
     * @returns {number} Result or 0
     */
    safeDivide(numerator, denominator) {
        return Math.abs(denominator) > this.EPSILON ? numerator / denominator : 0;
    },
    
    /**
     * Calculate percentage
     * @param {number} value - Value
     * @param {number} total - Total
     * @returns {number} Percentage
     */
    percentage(value, total) {
        return this.safeDivide(value, total) * 100;
    },
    
    /**
     * Calculate factorial
     * @param {number} n - Number
     * @returns {number} Factorial
     */
    factorial(n) {
        if (n <= 1) return 1;
        let result = 1;
        for (let i = 2; i <= n; i++) {
            result *= i;
        }
        return result;
    },
    
    /**
     * Calculate average of numbers
     * @param {...number} numbers - Numbers to average
     * @returns {number} Average
     */
    average(...numbers) {
        if (numbers.length === 0) return 0;
        const sum = numbers.reduce((a, b) => a + b, 0);
        return sum / numbers.length;
    },
    
    /**
     * Calculate sum of numbers
     * @param {...number} numbers - Numbers to sum
     * @returns {number} Sum
     */
    sum(...numbers) {
        return numbers.reduce((a, b) => a + b, 0);
    },
    
    /**
     * Calculate product of numbers
     * @param {...number} numbers - Numbers to multiply
     * @returns {number} Product
     */
    product(...numbers) {
        return numbers.reduce((a, b) => a * b, 1);
    },
    
    // ==================== GEOMETRY UTILITIES ====================
    
    /**
     * Calculate area of circle
     * @param {number} radius - Circle radius
     * @returns {number} Area
     */
    circleArea(radius) {
        return Math.PI * radius * radius;
    },
    
    /**
     * Calculate circumference of circle
     * @param {number} radius - Circle radius
     * @returns {number} Circumference
     */
    circleCircumference(radius) {
        return 2 * Math.PI * radius;
    },
    
    /**
     * Calculate area of triangle using Heron's formula
     * @param {number} a - Side a
     * @param {number} b - Side b
     * @param {number} c - Side c
     * @returns {number} Area
     */
    triangleArea(a, b, c) {
        const s = (a + b + c) / 2;
        return Math.sqrt(s * (s - a) * (s - b) * (s - c));
    },
    
    // ==================== BIT OPERATIONS ====================
    
    /**
     * Check if number is power of two
     * @param {number} value - Value to check
     * @returns {boolean} True if power of two
     */
    isPowerOfTwo(value) {
        return (value & (value - 1)) === 0 && value !== 0;
    },
    
    /**
     * Get next power of two
     * @param {number} value - Value
     * @returns {number} Next power of two
     */
    nextPowerOfTwo(value) {
        value--;
        value |= value >> 1;
        value |= value >> 2;
        value |= value >> 4;
        value |= value >> 8;
        value |= value >> 16;
        value++;
        return value;
    },
    
    /**
     * Get previous power of two
     * @param {number} value - Value
     * @returns {number} Previous power of two
     */
    prevPowerOfTwo(value) {
        value |= value >> 1;
        value |= value >> 2;
        value |= value >> 4;
        value |= value >> 8;
        value |= value >> 16;
        return value - (value >> 1);
    },
    
    // ==================== VALIDATION UTILITIES ====================
    
    /**
     * Check if value is number
     * @param {any} value - Value to check
     * @returns {boolean} True if number
     */
    isNumber(value) {
        return typeof value === 'number' && !isNaN(value) && isFinite(value);
    },
    
    /**
     * Check if value is integer
     * @param {any} value - Value to check
     * @returns {boolean} True if integer
     */
    isInteger(value) {
        return this.isNumber(value) && Math.floor(value) === value;
    },
    
    /**
     * Check if value is float
     * @param {any} value - Value to check
     * @returns {boolean} True if float
     */
    isFloat(value) {
        return this.isNumber(value) && !this.isInteger(value);
    },
    
    /**
     * Check if value is positive
     * @param {number} value - Value to check
     * @returns {boolean} True if positive
     */
    isPositive(value) {
        return this.isNumber(value) && value > 0;
    },
    
    /**
     * Check if value is negative
     * @param {number} value - Value to check
     * @returns {boolean} True if negative
     */
    isNegative(value) {
        return this.isNumber(value) && value < 0;
    },
    
    // ==================== CONVERSION UTILITIES ====================
    
    /**
     * Convert to radians if degrees flag is true
     * @param {number} value - Angle value
     * @param {boolean} isDegrees - Whether value is in degrees
     * @returns {number} Angle in radians
     */
    toRadians(value, isDegrees = false) {
        return isDegrees ? this.degToRad(value) : value;
    },
    
    /**
     * Convert to degrees if radians flag is false
     * @param {number} value - Angle value
     * @param {boolean} isRadians - Whether value is in radians
     * @returns {number} Angle in degrees
     */
    toDegrees(value, isRadians = true) {
        return isRadians ? this.radToDeg(value) : value;
    },
    
    /**
     * Convert bytes to human readable format
     * @param {number} bytes - Bytes
     * @param {number} decimals - Decimal places
     * @returns {string} Human readable string
     */
    formatBytes(bytes, decimals = 2) {
        if (bytes === 0) return '0 Bytes';
        
        const k = 1024;
        const dm = decimals < 0 ? 0 : decimals;
        const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB'];
        
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        
        return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
    }
};

// Export as default
export default MathHelpers;
