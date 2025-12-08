// Hanya matematika
export { Vector2, Vector3, Vector4, Matrix3, Matrix4, Quaternion } from '../INDEX_PER_MODULE/CORE_ENGINE/math.index.js';

// Named exports untuk tree shaking yang lebih baik
export { default as Vector2 } from '../../src/CORE_ENGINE/MATH_SYSTEM/VECTORS/Vector2.js';
export { default as Vector3 } from '../../src/CORE_ENGINE/MATH_SYSTEM/VECTORS/Vector3.js';
export { default as Vector4 } from '../../src/CORE_ENGINE/MATH_SYSTEM/VECTORS/Vector4.js';
export { default as Matrix2 } from '../../src/CORE_ENGINE/MATH_SYSTEM/MATRICES/Matrix2.js';
export { default as Matrix3 } from '../../src/CORE_ENGINE/MATH_SYSTEM/MATRICES/Matrix3.js';
export { default as Matrix4 } from '../../src/CORE_ENGINE/MATH_SYSTEM/MATRICES/Matrix4.js';
export { default as Quaternion } from '../../src/CORE_ENGINE/MATH_SYSTEM/ROTATION/Quaternion.js';
export { default as Euler } from '../../src/CORE_ENGINE/MATH_SYSTEM/ROTATION/Euler.js';
export { default as MathUtils } from '../../src/CORE_ENGINE/MATH_SYSTEM/MATH_UTILITIES/MathUtils.js';
export { default as Color } from '../../src/CORE_ENGINE/MATH_SYSTEM/COLOR_SYSTEM/Color.js';
export { default as Ray } from '../../src/CORE_ENGINE/MATH_SYSTEM/GEOMETRY_PRIMITIVES/Ray.js';
export { default as Box3 } from '../../src/CORE_ENGINE/MATH_SYSTEM/GEOMETRY_PRIMITIVES/Box3.js';
export { default as Sphere } from '../../src/CORE_ENGINE/MATH_SYSTEM/GEOMETRY_PRIMITIVES/Sphere.js';
export { default as Plane } from '../../src/CORE_ENGINE/MATH_SYSTEM/GEOMETRY_PRIMITIVES/Plane.js';
export { default as Frustum } from '../../src/CORE_ENGINE/MATH_SYSTEM/GEOMETRY_PRIMITIVES/Frustum.js';
export { default as MathConstants } from '../../src/CORE_ENGINE/MATH_SYSTEM/CONSTANTS/MathConstants.js';
