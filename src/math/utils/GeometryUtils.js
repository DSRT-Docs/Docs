/**
 * GeometryUtils.js - Geometry utility functions
 * Priority: MEDIUM
 * Dependencies: math/geometry/Bounds3D, math/geometry/Sphere3D, 
 *               math/geometry/Plane3D, math/geometry/Triangle3D
 */

export const GeometryUtils = {
    // ==================== POINT OPERATIONS ====================
    
    /**
     * Calculate distance between two 3D points
     * @param {Array} p1 - First point [x, y, z]
     * @param {Array} p2 - Second point [x, y, z]
     * @returns {number} Distance
     */
    distance3D(p1, p2) {
        const dx = p2[0] - p1[0];
        const dy = p2[1] - p1[1];
        const dz = p2[2] - p1[2];
        return Math.sqrt(dx * dx + dy * dy + dz * dz);
    },
    
    /**
     * Calculate squared distance between two 3D points
     * @param {Array} p1 - First point [x, y, z]
     * @param {Array} p2 - Second point [x, y, z]
     * @returns {number} Squared distance
     */
    distanceSquared3D(p1, p2) {
        const dx = p2[0] - p1[0];
        const dy = p2[1] - p1[1];
        const dz = p2[2] - p1[2];
        return dx * dx + dy * dy + dz * dz;
    },
    
    /**
     * Calculate midpoint between two points
     * @param {Array} p1 - First point
     * @param {Array} p2 - Second point
     * @returns {Array} Midpoint
     */
    midpoint(p1, p2) {
        const dimensions = Math.min(p1.length, p2.length);
        const result = [];
        for (let i = 0; i < dimensions; i++) {
            result.push((p1[i] + p2[i]) / 2);
        }
        return result;
    },
    
    // ==================== VECTOR OPERATIONS ====================
    
    /**
     * Calculate dot product of two vectors
     * @param {Array} v1 - First vector
     * @param {Array} v2 - Second vector
     * @returns {number} Dot product
     */
    dot(v1, v2) {
        let result = 0;
        const length = Math.min(v1.length, v2.length);
        for (let i = 0; i < length; i++) {
            result += v1[i] * v2[i];
        }
        return result;
    },
    
    /**
     * Calculate cross product of two 3D vectors
     * @param {Array} v1 - First vector [x, y, z]
     * @param {Array} v2 - Second vector [x, y, z]
     * @returns {Array} Cross product [x, y, z]
     */
    cross(v1, v2) {
        return [
            v1[1] * v2[2] - v1[2] * v2[1],
            v1[2] * v2[0] - v1[0] * v2[2],
            v1[0] * v2[1] - v1[1] * v2[0]
        ];
    },
    
    /**
     * Calculate vector length
     * @param {Array} v - Vector
     * @returns {number} Length
     */
    length(v) {
        let sum = 0;
        for (let i = 0; i < v.length; i++) {
            sum += v[i] * v[i];
        }
        return Math.sqrt(sum);
    },
    
    /**
     * Normalize vector
     * @param {Array} v - Vector
     * @returns {Array} Normalized vector
     */
    normalize(v) {
        const len = this.length(v);
        if (len === 0) return v.slice();
        
        const result = [];
        for (let i = 0; i < v.length; i++) {
            result.push(v[i] / len);
        }
        return result;
    },
    
    // ==================== TRIANGLE OPERATIONS ====================
    
    /**
     * Calculate triangle area from three points
     * @param {Array} a - Point A [x, y, z]
     * @param {Array} b - Point B [x, y, z]
     * @param {Array} c - Point C [x, y, z]
     * @returns {number} Area
     */
    triangleArea(a, b, c) {
        const ab = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
        const ac = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
        const cross = this.cross(ab, ac);
        return this.length(cross) / 2;
    },
    
    /**
     * Calculate triangle normal
     * @param {Array} a - Point A [x, y, z]
     * @param {Array} b - Point B [x, y, z]
     * @param {Array} c - Point C [x, y, z]
     * @returns {Array} Normal vector
     */
    triangleNormal(a, b, c) {
        const ab = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
        const ac = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
        return this.normalize(this.cross(ab, ac));
    },
    
    /**
     * Check if point is inside triangle (2D)
     * @param {Array} point - Point [x, y]
     * @param {Array} a - Triangle point A [x, y]
     * @param {Array} b - Triangle point B [x, y]
     * @param {Array} c - Triangle point C [x, y]
     * @returns {boolean} True if point is inside
     */
    pointInTriangle2D(point, a, b, c) {
        const [px, py] = point;
        const [ax, ay] = a;
        const [bx, by] = b;
        const [cx, cy] = c;
        
        const area = 0.5 * (-by * cx + ay * (-bx + cx) + ax * (by - cy) + bx * cy);
        const s = 1 / (2 * area) * (ay * cx - ax * cy + (cy - ay) * px + (ax - cx) * py);
        const t = 1 / (2 * area) * (ax * by - ay * bx + (ay - by) * px + (bx - ax) * py);
        
        return s > 0 && t > 0 && (1 - s - t) > 0;
    },
    
    // ==================== BOUNDING VOLUME OPERATIONS ====================
    
    /**
     * Calculate bounding sphere for points
     * @param {Array} points - Array of points
     * @returns {Object} {center: [x, y, z], radius: number}
     */
    computeBoundingSphere(points) {
        if (points.length === 0) {
            return { center: [0, 0, 0], radius: 0 };
        }
        
        // Simple implementation: use min/max bounds
        let minX = Infinity, maxX = -Infinity;
        let minY = Infinity, maxY = -Infinity;
        let minZ = Infinity, maxZ = -Infinity;
        
        for (const point of points) {
            minX = Math.min(minX, point[0]);
            maxX = Math.max(maxX, point[0]);
            minY = Math.min(minY, point[1]);
            maxY = Math.max(maxY, point[1]);
            minZ = Math.min(minZ, point[2]);
            maxZ = Math.max(maxZ, point[2]);
        }
        
        const center = [
            (minX + maxX) / 2,
            (minY + maxY) / 2,
            (minZ + maxZ) / 2
        ];
        
        let maxDistance = 0;
        for (const point of points) {
            const dist = this.distanceSquared3D(center, point);
            if (dist > maxDistance) {
                maxDistance = dist;
            }
        }
        
        return {
            center,
            radius: Math.sqrt(maxDistance)
        };
    },
    
    /**
     * Calculate axis-aligned bounding box
     * @param {Array} points - Array of points
     * @returns {Object} {min: [x, y, z], max: [x, y, z]}
     */
    computeBoundingBox(points) {
        if (points.length === 0) {
            return { min: [0, 0, 0], max: [0, 0, 0] };
        }
        
        let minX = Infinity, maxX = -Infinity;
        let minY = Infinity, maxY = -Infinity;
        let minZ = Infinity, maxZ = -Infinity;
        
        for (const point of points) {
            minX = Math.min(minX, point[0]);
            maxX = Math.max(maxX, point[0]);
            minY = Math.min(minY, point[1]);
            maxY = Math.max(maxY, point[1]);
            minZ = Math.min(minZ, point[2]);
            maxZ = Math.max(maxZ, point[2]);
        }
        
        return {
            min: [minX, minY, minZ],
            max: [maxX, maxY, maxZ]
        };
    },
    
    // ==================== TRANSFORMATION HELPERS ====================
    
    /**
     * Apply translation to points
     * @param {Array} points - Array of points
     * @param {Array} translation - Translation vector [x, y, z]
     * @returns {Array} Translated points
     */
    translatePoints(points, translation) {
        return points.map(point => [
            point[0] + translation[0],
            point[1] + translation[1],
            point[2] + translation[2]
        ]);
    },
    
    /**
     * Apply scale to points
     * @param {Array} points - Array of points
     * @param {Array|number} scale - Scale vector or uniform scale
     * @returns {Array} Scaled points
     */
    scalePoints(points, scale) {
        const scaleX = Array.isArray(scale) ? scale[0] : scale;
        const scaleY = Array.isArray(scale) ? scale[1] : scale;
        const scaleZ = Array.isArray(scale) ? scale[2] : scale;
        
        return points.map(point => [
            point[0] * scaleX,
            point[1] * scaleY,
            point[2] * scaleZ
        ]);
    },
    
    // ==================== GEOMETRIC CALCULATIONS ====================
    
    /**
     * Calculate centroid of points
     * @param {Array} points - Array of points
     * @returns {Array} Centroid [x, y, z]
     */
    centroid(points) {
        if (points.length === 0) return [0, 0, 0];
        
        const sum = [0, 0, 0];
        for (const point of points) {
            sum[0] += point[0];
            sum[1] += point[1];
            sum[2] += point[2];
        }
        
        return [
            sum[0] / points.length,
            sum[1] / points.length,
            sum[2] / points.length
        ];
    },
    
    /**
     * Calculate surface area of mesh
     * @param {Array} triangles - Array of triangles [ [a,b,c], ... ]
     * @returns {number} Total surface area
     */
    surfaceArea(triangles) {
        let totalArea = 0;
        for (const triangle of triangles) {
            totalArea += this.triangleArea(...triangle);
        }
        return totalArea;
    },
    
    /**
     * Calculate volume of closed mesh
     * @param {Array} triangles - Array of triangles [ [a,b,c], ... ]
     * @returns {number} Volume
     */
    volume(triangles) {
        let totalVolume = 0;
        
        for (const triangle of triangles) {
            const [a, b, c] = triangle;
            const signedVolume = a[0] * (b[1] * c[2] - c[1] * b[2]) +
                               a[1] * (b[2] * c[0] - c[2] * b[0]) +
                               a[2] * (b[0] * c[1] - c[0] * b[1]);
            totalVolume += signedVolume;
        }
        
        return Math.abs(totalVolume) / 6;
    },
    
    // ==================== PROJECTION OPERATIONS ====================
    
    /**
     * Project point onto plane
     * @param {Array} point - Point [x, y, z]
     * @param {Array} planePoint - Point on plane [x, y, z]
     * @param {Array} planeNormal - Plane normal [x, y, z]
     * @returns {Array} Projected point
     */
    projectPointToPlane(point, planePoint, planeNormal) {
        const normalizedNormal = this.normalize(planeNormal);
        const vector = [
            point[0] - planePoint[0],
            point[1] - planePoint[1],
            point[2] - planePoint[2]
        ];
        
        const distance = this.dot(vector, normalizedNormal);
        
        return [
            point[0] - distance * normalizedNormal[0],
            point[1] - distance * normalizedNormal[1],
            point[2] - distance * normalizedNormal[2]
        ];
    },
    
    /**
     * Calculate reflection of point across plane
     * @param {Array} point - Point [x, y, z]
     * @param {Array} planePoint - Point on plane [x, y, z]
     * @param {Array} planeNormal - Plane normal [x, y, z]
     * @returns {Array} Reflected point
     */
    reflectPointAcrossPlane(point, planePoint, planeNormal) {
        const normalizedNormal = this.normalize(planeNormal);
        const vector = [
            point[0] - planePoint[0],
            point[1] - planePoint[1],
            point[2] - planePoint[2]
        ];
        
        const distance = 2 * this.dot(vector, normalizedNormal);
        
        return [
            point[0] - distance * normalizedNormal[0],
            point[1] - distance * normalizedNormal[1],
            point[2] - distance * normalizedNormal[2]
        ];
    },
    
    // ==================== INTERSECTION TESTS ====================
    
    /**
     * Check if two spheres intersect
     * @param {Array} center1 - First sphere center
     * @param {number} radius1 - First sphere radius
     * @param {Array} center2 - Second sphere center
     * @param {number} radius2 - Second sphere radius
     * @returns {boolean} True if spheres intersect
     */
    spheresIntersect(center1, radius1, center2, radius2) {
        const distance = this.distance3D(center1, center2);
        return distance <= (radius1 + radius2);
    },
    
    /**
     * Check if sphere contains point
     * @param {Array} sphereCenter - Sphere center
     * @param {number} sphereRadius - Sphere radius
     * @param {Array} point - Point
     * @returns {boolean} True if point is inside sphere
     */
    sphereContainsPoint(sphereCenter, sphereRadius, point) {
        const distance = this.distance3D(sphereCenter, point);
        return distance <= sphereRadius;
    },
    
    // ==================== MESH UTILITIES ====================
    
    /**
     * Calculate vertex normals for mesh
     * @param {Array} vertices - Array of vertices
     * @param {Array} indices - Array of triangle indices
     * @returns {Array} Vertex normals
     */
    calculateVertexNormals(vertices, indices) {
        const vertexNormals = new Array(vertices.length).fill(0).map(() => [0, 0, 0]);
        const vertexAreas = new Array(vertices.length).fill(0);
        
        for (let i = 0; i < indices.length; i += 3) {
            const i1 = indices[i];
            const i2 = indices[i + 1];
            const i3 = indices[i + 2];
            
            const v1 = vertices[i1];
            const v2 = vertices[i2];
            const v3 = vertices[i3];
            
            const normal = this.triangleNormal(v1, v2, v3);
            const area = this.triangleArea(v1, v2, v3);
            
            for (let j = 0; j < 3; j++) {
                vertexNormals[i1][j] += normal[j] * area;
                vertexNormals[i2][j] += normal[j] * area;
                vertexNormals[i3][j] += normal[j] * area;
                
                vertexAreas[i1] += area;
                vertexAreas[i2] += area;
                vertexAreas[i3] += area;
            }
        }
        
        // Normalize vertex normals
        for (let i = 0; i < vertexNormals.length; i++) {
            if (vertexAreas[i] > 0) {
                vertexNormals[i] = this.normalize(vertexNormals[i]);
            }
        }
        
        return vertexNormals;
    }
};

export default GeometryUtils;
