/**
 * MathTypes.js - Type definitions and type guards
 * Priority: CRITICAL
 * Dependencies: None
 */

export const MathTypes = {
    // ==================== TYPE GUARDS ====================
    
    /**
     * Check if value is a number
     * @param {any} value - Value to check
     * @returns {boolean} True if number
     */
    isNumber(value) {
        return typeof value === 'number' && !isNaN(value) && isFinite(value);
    },
    
    /**
     * Check if value is an integer
     * @param {any} value - Value to check
     * @returns {boolean} True if integer
     */
    isInteger(value) {
        return this.isNumber(value) && Math.floor(value) === value;
    },
    
    /**
     * Check if value is a float
     * @param {any} value - Value to check
     * @returns {boolean} True if float
     */
    isFloat(value) {
        return this.isNumber(value) && !this.isInteger(value);
    },
    
    /**
     * Check if value is a positive number
     * @param {any} value - Value to check
     * @returns {boolean} True if positive number
     */
    isPositive(value) {
        return this.isNumber(value) && value > 0;
    },
    
    /**
     * Check if value is a negative number
     * @param {any} value - Value to check
     * @returns {boolean} True if negative number
     */
    isNegative(value) {
        return this.isNumber(value) && value < 0;
    },
    
    /**
     * Check if value is zero (within epsilon)
     * @param {any} value - Value to check
     * @param {number} epsilon - Tolerance
     * @returns {boolean} True if approximately zero
     */
    isZero(value, epsilon = 1e-10) {
        return this.isNumber(value) && Math.abs(value) <= epsilon;
    },
    
    /**
     * Check if value is an array of numbers
     * @param {any} value - Value to check
     * @returns {boolean} True if number array
     */
    isNumberArray(value) {
        return Array.isArray(value) && value.every(v => this.isNumber(v));
    },
    
    /**
     * Check if value is a 2D vector
     * @param {any} value - Value to check
     * @returns {boolean} True if Vec2
     */
    isVec2(value) {
        return Array.isArray(value) && value.length === 2 && this.isNumberArray(value);
    },
    
    /**
     * Check if value is a 3D vector
     * @param {any} value - Value to check
     * @returns {boolean} True if Vec3
     */
    isVec3(value) {
        return Array.isArray(value) && value.length === 3 && this.isNumberArray(value);
    },
    
    /**
     * Check if value is a 4D vector
     * @param {any} value - Value to check
     * @returns {boolean} True if Vec4
     */
    isVec4(value) {
        return Array.isArray(value) && value.length === 4 && this.isNumberArray(value);
    },
    
    /**
     * Check if value is a 2x2 matrix
     * @param {any} value - Value to check
     * @returns {boolean} True if Mat2
     */
    isMat2(value) {
        return Array.isArray(value) && value.length === 4 && this.isNumberArray(value);
    },
    
    /**
     * Check if value is a 3x3 matrix
     * @param {any} value - Value to check
     * @returns {boolean} True if Mat3
     */
    isMat3(value) {
        return Array.isArray(value) && value.length === 9 && this.isNumberArray(value);
    },
    
    /**
     * Check if value is a 4x4 matrix
     * @param {any} value - Value to check
     * @returns {boolean} True if Mat4
     */
    isMat4(value) {
        return Array.isArray(value) && value.length === 16 && this.isNumberArray(value);
    },
    
    /**
     * Check if value is a quaternion
     * @param {any} value - Value to check
     * @returns {boolean} True if quaternion
     */
    isQuat(value) {
        return Array.isArray(value) && value.length === 4 && this.isNumberArray(value);
    },
    
    /**
     * Check if value is a color (RGBA array)
     * @param {any} value - Value to check
     * @returns {boolean} True if color
     */
    isColor(value) {
        return Array.isArray(value) && 
               (value.length === 3 || value.length === 4) && 
               this.isNumberArray(value) &&
               value.every(v => v >= 0 && v <= 1);
    },
    
    /**
     * Check if value is an Euler angles object
     * @param {any} value - Value to check
     * @returns {boolean} True if Euler angles
     */
    isEuler(value) {
        return value && 
               typeof value === 'object' &&
               this.isNumber(value.x) &&
               this.isNumber(value.y) &&
               this.isNumber(value.z) &&
               typeof value.order === 'string';
    },
    
    // ==================== TYPE VALIDATION ====================
    
    /**
     * Validate number
     * @param {any} value - Value to validate
     * @param {string} name - Variable name for error message
     * @returns {number} Validated number
     * @throws {Error} If validation fails
     */
    validateNumber(value, name = 'value') {
        if (!this.isNumber(value)) {
            throw new TypeError(`${name} must be a valid number, got ${typeof value}`);
        }
        return value;
    },
    
    /**
     * Validate integer
     * @param {any} value - Value to validate
     * @param {string} name - Variable name for error message
     * @returns {number} Validated integer
     * @throws {Error} If validation fails
     */
    validateInteger(value, name = 'value') {
        if (!this.isInteger(value)) {
            throw new TypeError(`${name} must be an integer, got ${value}`);
        }
        return value;
    },
    
    /**
     * Validate positive number
     * @param {any} value - Value to validate
     * @param {string} name - Variable name for error message
     * @returns {number} Validated positive number
     * @throws {Error} If validation fails
     */
    validatePositive(value, name = 'value') {
        const num = this.validateNumber(value, name);
        if (num <= 0) {
            throw new RangeError(`${name} must be positive, got ${num}`);
        }
        return num;
    },
    
    /**
     * Validate number in range
     * @param {any} value - Value to validate
     * @param {number} min - Minimum value
     * @param {number} max - Maximum value
     * @param {string} name - Variable name for error message
     * @returns {number} Validated number
     * @throws {Error} If validation fails
     */
    validateRange(value, min, max, name = 'value') {
        const num = this.validateNumber(value, name);
        if (num < min || num > max) {
            throw new RangeError(`${name} must be between ${min} and ${max}, got ${num}`);
        }
        return num;
    },
    
    /**
     * Validate Vec2
     * @param {any} value - Value to validate
     * @param {string} name - Variable name for error message
     * @returns {Array} Validated Vec2
     * @throws {Error} If validation fails
     */
    validateVec2(value, name = 'vector') {
        if (!this.isVec2(value)) {
            throw new TypeError(`${name} must be a Vec2 array [x, y]`);
        }
        return value;
    },
    
    /**
     * Validate Vec3
     * @param {any} value - Value to validate
     * @param {string} name - Variable name for error message
     * @returns {Array} Validated Vec3
     * @throws {Error} If validation fails
     */
    validateVec3(value, name = 'vector') {
        if (!this.isVec3(value)) {
            throw new TypeError(`${name} must be a Vec3 array [x, y, z]`);
        }
        return value;
    },
    
    /**
     * Validate Vec4
     * @param {any} value - Value to validate
     * @param {string} name - Variable name for error message
     * @returns {Array} Validated Vec4
     * @throws {Error} If validation fails
     */
    validateVec4(value, name = 'vector') {
        if (!this.isVec4(value)) {
            throw new TypeError(`${name} must be a Vec4 array [x, y, z, w]`);
        }
        return value;
    },
    
    /**
     * Validate Mat4
     * @param {any} value - Value to validate
     * @param {string} name - Variable name for error message
     * @returns {Array} Validated Mat4
     * @throws {Error} If validation fails
     */
    validateMat4(value, name = 'matrix') {
        if (!this.isMat4(value)) {
            throw new TypeError(`${name} must be a Mat4 array of 16 numbers`);
        }
        return value;
    },
    
    /**
     * Validate quaternion
     * @param {any} value - Value to validate
     * @param {string} name - Variable name for error message
     * @returns {Array} Validated quaternion
     * @throws {Error} If validation fails
     */
    validateQuat(value, name = 'quaternion') {
        if (!this.isQuat(value)) {
            throw new TypeError(`${name} must be a quaternion array [x, y, z, w]`);
        }
        return value;
    },
    
    // ==================== TYPE CREATION ====================
    
    /**
     * Create a Vec2
     * @param {number|Array} x - X value or array
     * @param {number} y - Y value
     * @returns {Array} Vec2 [x, y]
     */
    createVec2(x = 0, y = 0) {
        if (Array.isArray(x) && x.length >= 2) {
            return [x[0], x[1]];
        }
        return [x, y];
    },
    
    /**
     * Create a Vec3
     * @param {number|Array} x - X value or array
     * @param {number} y - Y value
     * @param {number} z - Z value
     * @returns {Array} Vec3 [x, y, z]
     */
    createVec3(x = 0, y = 0, z = 0) {
        if (Array.isArray(x) && x.length >= 3) {
            return [x[0], x[1], x[2]];
        }
        return [x, y, z];
    },
    
    /**
     * Create a Vec4
     * @param {number|Array} x - X value or array
     * @param {number} y - Y value
     * @param {number} z - Z value
     * @param {number} w - W value
     * @returns {Array} Vec4 [x, y, z, w]
     */
    createVec4(x = 0, y = 0, z = 0, w = 0) {
        if (Array.isArray(x) && x.length >= 4) {
            return [x[0], x[1], x[2], x[3]];
        }
        return [x, y, z, w];
    },
    
    /**
     * Create a Mat4 identity matrix
     * @returns {Array} Mat4 identity
     */
    createMat4Identity() {
        return [
            1, 0, 0, 0,
            0, 1, 0, 0,
            0, 0, 1, 0,
            0, 0, 0, 1
        ];
    },
    
    /**
     * Create identity quaternion
     * @returns {Array} Identity quaternion [0, 0, 0, 1]
     */
    createQuatIdentity() {
        return [0, 0, 0, 1];
    },
    
    // ==================== TYPE CONVERSION ====================
    
    /**
     * Convert to number array
     * @param {any} value - Value to convert
     * @param {number} length - Expected length
     * @returns {Array} Number array
     */
    toNumberArray(value, length = undefined) {
        if (Array.isArray(value)) {
            const result = value.map(v => Number(v));
            if (length !== undefined && result.length !== length) {
                throw new Error(`Expected array of length ${length}, got ${result.length}`);
            }
            return result;
        }
        
        if (this.isNumber(value)) {
            return length === 1 ? [value] : Array(length || 1).fill(value);
        }
        
        throw new TypeError(`Cannot convert ${typeof value} to number array`);
    },
    
    /**
     * Convert to Vec2
     * @param {any} value - Value to convert
     * @returns {Array} Vec2
     */
    toVec2(value) {
        if (this.isVec2(value)) return value;
        if (this.isVec3(value)) return [value[0], value[1]];
        if (this.isVec4(value)) return [value[0], value[1]];
        return this.createVec2(value);
    },
    
    /**
     * Convert to Vec3
     * @param {any} value - Value to convert
     * @returns {Array} Vec3
     */
    toVec3(value) {
        if (this.isVec3(value)) return value;
        if (this.isVec2(value)) return [value[0], value[1], 0];
        if (this.isVec4(value)) return [value[0], value[1], value[2]];
        return this.createVec3(value);
    },
    
    /**
     * Convert to Vec4
     * @param {any} value - Value to convert
     * @param {number} w - W component (default: 1)
     * @returns {Array} Vec4
     */
    toVec4(value, w = 1) {
        if (this.isVec4(value)) return value;
        if (this.isVec3(value)) return [value[0], value[1], value[2], w];
        if (this.isVec2(value)) return [value[0], value[1], 0, w];
        return this.createVec4(value, w);
    },
    
    // ==================== TYPE COMPARISON ====================
    
    /**
     * Check if two values are approximately equal
     * @param {any} a - First value
     * @param {any} b - Second value
     * @param {number} epsilon - Tolerance
     * @returns {boolean} True if approximately equal
     */
    approxEqual(a, b, epsilon = 1e-10) {
        if (this.isNumber(a) && this.isNumber(b)) {
            return Math.abs(a - b) <= epsilon;
        }
        
        if (Array.isArray(a) && Array.isArray(b)) {
            if (a.length !== b.length) return false;
            for (let i = 0; i < a.length; i++) {
                if (!this.approxEqual(a[i], b[i], epsilon)) {
                    return false;
                }
            }
            return true;
        }
        
        return a === b;
    },
    
    /**
     * Check if two arrays have same values
     * @param {Array} a - First array
     * @param {Array} b - Second array
     * @returns {boolean} True if arrays have same values
     */
    arraysEqual(a, b) {
        if (!Array.isArray(a) || !Array.isArray(b)) return false;
        if (a.length !== b.length) return false;
        
        for (let i = 0; i < a.length; i++) {
            if (a[i] !== b[i]) return false;
        }
        
        return true;
    },
    
    // ==================== TYPE INFORMATION ====================
    
    /**
     * Get type name of value
     * @param {any} value - Value to check
     * @returns {string} Type name
     */
    getTypeName(value) {
        if (this.isVec2(value)) return 'Vec2';
        if (this.isVec3(value)) return 'Vec3';
        if (this.isVec4(value)) return 'Vec4';
        if (this.isMat2(value)) return 'Mat2';
        if (this.isMat3(value)) return 'Mat3';
        if (this.isMat4(value)) return 'Mat4';
        if (this.isQuat(value)) return 'Quat';
        if (this.isColor(value)) return 'Color';
        if (this.isEuler(value)) return 'Euler';
        if (this.isNumber(value)) return 'Number';
        if (Array.isArray(value)) return 'Array';
        if (value === null) return 'Null';
        if (value === undefined) return 'Undefined';
        return typeof value;
    },
    
    /**
     * Get dimensions of value
     * @param {any} value - Value to check
     * @returns {number|Array} Dimensions
     */
    getDimensions(value) {
        if (this.isVec2(value)) return 2;
        if (this.isVec3(value)) return 3;
        if (this.isVec4(value)) return 4;
        if (this.isMat2(value)) return [2, 2];
        if (this.isMat3(value)) return [3, 3];
        if (this.isMat4(value)) return [4, 4];
        if (Array.isArray(value)) return value.length;
        return 1;
    },
    
    // ==================== TYPE SAFETY UTILITIES ====================
    
    /**
     * Ensure value is within safe range
     * @param {number} value - Value to check
     * @param {number} min - Minimum safe value
     * @param {number} max - Maximum safe value
     * @param {number} defaultValue - Default if out of range
     * @returns {number} Safe value
     */
    clampSafe(value, min = -Number.MAX_SAFE_INTEGER, max = Number.MAX_SAFE_INTEGER, defaultValue = 0) {
        if (!this.isNumber(value)) return defaultValue;
        return Math.max(min, Math.min(max, value));
    },
    
    /**
     * Ensure array has valid numbers
     * @param {Array} array - Array to check
     * @param {number} defaultValue - Default value for invalid items
     * @returns {Array} Safe array
     */
    makeArraySafe(array, defaultValue = 0) {
        if (!Array.isArray(array)) return [defaultValue];
        
        return array.map(item => 
            this.isNumber(item) ? item : defaultValue
        );
    },
    
    /**
     * Deep clone math object
     * @param {any} obj - Object to clone
     * @returns {any} Cloned object
     */
    clone(obj) {
        if (Array.isArray(obj)) {
            return obj.map(item => this.clone(item));
        }
        
        if (obj && typeof obj === 'object') {
            const cloned = {};
            for (const key in obj) {
                cloned[key] = this.clone(obj[key]);
            }
            return cloned;
        }
        
        return obj;
    }
};

export default MathTypes;
