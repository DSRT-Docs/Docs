/**
 * MeshUtils.js - Mesh manipulation utilities
 * Priority: LOW
 * Dependencies: math/geometry/Triangle3D, math/utils/GeometryUtils
 */

export const MeshUtils = {
    // ==================== MESH CREATION ====================
    
    /**
     * Create plane mesh
     * @param {number} width - Width of plane
     * @param {number} height - Height of plane
     * @param {number} widthSegments - Number of width segments
     * @param {number} heightSegments - Number of height segments
     * @returns {Object} {vertices, indices, normals, uvs}
     */
    createPlane(width = 1, height = 1, widthSegments = 1, heightSegments = 1) {
        const vertices = [];
        const indices = [];
        const normals = [];
        const uvs = [];
        
        const halfWidth = width / 2;
        const halfHeight = height / 2;
        
        const gridX = widthSegments + 1;
        const gridY = heightSegments + 1;
        
        const segmentWidth = width / widthSegments;
        const segmentHeight = height / heightSegments;
        
        // Create vertices
        for (let iy = 0; iy < gridY; iy++) {
            const y = iy * segmentHeight - halfHeight;
            
            for (let ix = 0; ix < gridX; ix++) {
                const x = ix * segmentWidth - halfWidth;
                
                vertices.push(x, -y, 0);
                normals.push(0, 0, 1);
                uvs.push(ix / widthSegments, 1 - (iy / heightSegments));
            }
        }
        
        // Create indices
        for (let iy = 0; iy < heightSegments; iy++) {
            for (let ix = 0; ix < widthSegments; ix++) {
                const a = ix + gridX * iy;
                const b = ix + gridX * (iy + 1);
                const c = (ix + 1) + gridX * (iy + 1);
                const d = (ix + 1) + gridX * iy;
                
                indices.push(a, b, d);
                indices.push(b, c, d);
            }
        }
        
        return { vertices, indices, normals, uvs };
    },
    
    /**
     * Create box mesh
     * @param {number} width - Width of box
     * @param {number} height - Height of box
     * @param {number} depth - Depth of box
     * @returns {Object} {vertices, indices, normals, uvs}
     */
    createBox(width = 1, height = 1, depth = 1) {
        const vertices = [];
        const indices = [];
        const normals = [];
        const uvs = [];
        
        const halfWidth = width / 2;
        const halfHeight = height / 2;
        const halfDepth = depth / 2;
        
        // Define the 8 vertices of the box
        const boxVertices = [
            [-halfWidth, -halfHeight, -halfDepth],
            [halfWidth, -halfHeight, -halfDepth],
            [halfWidth, halfHeight, -halfDepth],
            [-halfWidth, halfHeight, -halfDepth],
            [-halfWidth, -halfHeight, halfDepth],
            [halfWidth, -halfHeight, halfDepth],
            [halfWidth, halfHeight, halfDepth],
            [-halfWidth, halfHeight, halfDepth]
        ];
        
        // Define the 6 faces (with vertex indices)
        const faces = [
            [0, 1, 2, 3], // front
            [4, 7, 6, 5], // back
            [0, 4, 5, 1], // bottom
            [3, 2, 6, 7], // top
            [0, 3, 7, 4], // left
            [1, 5, 6, 2]  // right
        ];
        
        // Define face normals
        const faceNormals = [
            [0, 0, -1],  // front
            [0, 0, 1],   // back
            [0, -1, 0],  // bottom
            [0, 1, 0],   // top
            [-1, 0, 0],  // left
            [1, 0, 0]    // right
        ];
        
        // Define UV coordinates for each face
        const faceUVs = [
            [0, 0, 1, 0, 1, 1, 0, 1],
            [0, 0, 1, 0, 1, 1, 0, 1],
            [0, 0, 1, 0, 1, 1, 0, 1],
            [0, 0, 1, 0, 1, 1, 0, 1],
            [0, 0, 1, 0, 1, 1, 0, 1],
            [0, 0, 1, 0, 1, 1, 0, 1]
        ];
        
        let vertexIndex = 0;
        
        // Create each face
        for (let faceIndex = 0; faceIndex < 6; faceIndex++) {
            const face = faces[faceIndex];
            const normal = faceNormals[faceIndex];
            const uv = faceUVs[faceIndex];
            
            // Add vertices for this face
            for (let i = 0; i < 4; i++) {
                const vertex = boxVertices[face[i]];
                vertices.push(...vertex);
                normals.push(...normal);
                uvs.push(uv[i * 2], uv[i * 2 + 1]);
            }
            
            // Add indices for two triangles (quad)
            indices.push(
                vertexIndex, vertexIndex + 1, vertexIndex + 2,
                vertexIndex, vertexIndex + 2, vertexIndex + 3
            );
            
            vertexIndex += 4;
        }
        
        return { vertices, indices, normals, uvs };
    },
    
    /**
     * Create sphere mesh
     * @param {number} radius - Sphere radius
     * @param {number} widthSegments - Number of horizontal segments
     * @param {number} heightSegments - Number of vertical segments
     * @returns {Object} {vertices, indices, normals, uvs}
     */
    createSphere(radius = 1, widthSegments = 32, heightSegments = 16) {
        const vertices = [];
        const indices = [];
        const normals = [];
        const uvs = [];
        
        const phiStart = 0;
        const phiLength = Math.PI * 2;
        const thetaStart = 0;
        const thetaLength = Math.PI;
        
        widthSegments = Math.max(3, Math.floor(widthSegments));
        heightSegments = Math.max(2, Math.floor(heightSegments));
        
        const thetaEnd = thetaStart + thetaLength;
        
        let index = 0;
        const grid = [];
        
        // Generate vertices, normals, and uvs
        for (let iy = 0; iy <= heightSegments; iy++) {
            const verticesRow = [];
            const v = iy / heightSegments;
            
            for (let ix = 0; ix <= widthSegments; ix++) {
                const u = ix / widthSegments;
                
                // Vertex position
                const x = -radius * Math.cos(phiStart + u * phiLength) * Math.sin(thetaStart + v * thetaLength);
                const y = radius * Math.cos(thetaStart + v * thetaLength);
                const z = radius * Math.sin(phiStart + u * phiLength) * Math.sin(thetaStart + v * thetaLength);
                
                vertices.push(x, y, z);
                
                // Normal (normalized position)
                const normal = [x / radius, y / radius, z / radius];
                normals.push(...normal);
                
                // UV
                uvs.push(u, 1 - v);
                
                verticesRow.push(index++);
            }
            
            grid.push(verticesRow);
        }
        
        // Generate indices
        for (let iy = 0; iy < heightSegments; iy++) {
            for (let ix = 0; ix < widthSegments; ix++) {
                const a = grid[iy][ix + 1];
                const b = grid[iy][ix];
                const c = grid[iy + 1][ix];
                const d = grid[iy + 1][ix + 1];
                
                if (iy !== 0 || thetaStart > 0) {
                    indices.push(a, b, d);
                }
                if (iy !== heightSegments - 1 || thetaEnd < Math.PI) {
                    indices.push(b, c, d);
                }
            }
        }
        
        return { vertices, indices, normals, uvs };
    },
    
    // ==================== MESH TRANSFORMATIONS ====================
    
    /**
     * Subdivide mesh
     * @param {Array} vertices - Original vertices
     * @param {Array} indices - Original indices
     * @param {number} iterations - Number of subdivision iterations
     * @returns {Object} {vertices, indices}
     */
    subdivideMesh(vertices, indices, iterations = 1) {
        let currentVertices = vertices.slice();
        let currentIndices = indices.slice();
        
        for (let iter = 0; iter < iterations; iter++) {
            const newVertices = currentVertices.slice();
            const newIndices = [];
            const edgeMap = new Map();
            
            // Function to get or create midpoint vertex
            const getMidpoint = (i1, i2) => {
                const key = i1 < i2 ? `${i1}_${i2}` : `${i2}_${i1}`;
                
                if (edgeMap.has(key)) {
                    return edgeMap.get(key);
                }
                
                const v1 = [
                    currentVertices[i1 * 3],
                    currentVertices[i1 * 3 + 1],
                    currentVertices[i1 * 3 + 2]
                ];
                const v2 = [
                    currentVertices[i2 * 3],
                    currentVertices[i2 * 3 + 1],
                    currentVertices[i2 * 3 + 2]
                ];
                
                const midpoint = [
                    (v1[0] + v2[0]) / 2,
                    (v1[1] + v2[1]) / 2,
                    (v1[2] + v2[2]) / 2
                ];
                
                const newIndex = newVertices.length / 3;
                newVertices.push(...midpoint);
                edgeMap.set(key, newIndex);
                
                return newIndex;
            };
            
            // Subdivide each triangle into 4 smaller triangles
            for (let i = 0; i < currentIndices.length; i += 3) {
                const v1 = currentIndices[i];
                const v2 = currentIndices[i + 1];
                const v3 = currentIndices[i + 2];
                
                const a = getMidpoint(v1, v2);
                const b = getMidpoint(v2, v3);
                const c = getMidpoint(v3, v1);
                
                // Add 4 new triangles
                newIndices.push(v1, a, c);
                newIndices.push(v2, b, a);
                newIndices.push(v3, c, b);
                newIndices.push(a, b, c);
            }
            
            currentVertices = newVertices;
            currentIndices = newIndices;
        }
        
        return {
            vertices: currentVertices,
            indices: currentIndices
        };
    },
    
    /**
     * Calculate mesh normals
     * @param {Array} vertices - Mesh vertices
     * @param {Array} indices - Mesh indices
     * @returns {Array} Vertex normals
     */
    calculateMeshNormals(vertices, indices) {
        const normals = new Array(vertices.length).fill(0);
        
        for (let i = 0; i < indices.length; i += 3) {
            const i1 = indices[i] * 3;
            const i2 = indices[i + 1] * 3;
            const i3 = indices[i + 2] * 3;
            
            const v1 = [vertices[i1], vertices[i1 + 1], vertices[i1 + 2]];
            const v2 = [vertices[i2], vertices[i2 + 1], vertices[i2 + 2]];
            const v3 = [vertices[i3], vertices[i3 + 1], vertices[i3 + 2]];
            
            // Calculate triangle normal
            const edge1 = [v2[0] - v1[0], v2[1] - v1[1], v2[2] - v1[2]];
            const edge2 = [v3[0] - v1[0], v3[1] - v1[1], v3[2] - v1[2]];
            
            const normal = [
                edge1[1] * edge2[2] - edge1[2] * edge2[1],
                edge1[2] * edge2[0] - edge1[0] * edge2[2],
                edge1[0] * edge2[1] - edge1[1] * edge2[0]
            ];
            
            // Normalize
            const length = Math.sqrt(normal[0] * normal[0] + normal[1] * normal[1] + normal[2] * normal[2]);
            if (length > 0) {
                normal[0] /= length;
                normal[1] /= length;
                normal[2] /= length;
            }
            
            // Add to vertex normals
            for (let j = 0; j < 3; j++) {
                normals[i1 + j] += normal[j];
                normals[i2 + j] += normal[j];
                normals[i3 + j] += normal[j];
            }
        }
        
        // Normalize vertex normals
        for (let i = 0; i < normals.length; i += 3) {
            const length = Math.sqrt(
                normals[i] * normals[i] + 
                normals[i + 1] * normals[i + 1] + 
                normals[i + 2] * normals[i + 2]
            );
            
            if (length > 0) {
                normals[i] /= length;
                normals[i + 1] /= length;
                normals[i + 2] /= length;
            }
        }
        
        return normals;
    },
    
    // ==================== MESH ANALYSIS ====================
    
    /**
     * Calculate mesh bounding box
     * @param {Array} vertices - Mesh vertices
     * @returns {Object} {min: [x,y,z], max: [x,y,z], center: [x,y,z], size: [x,y,z]}
     */
    calculateBoundingBox(vertices) {
        if (vertices.length === 0) {
            return {
                min: [0, 0, 0],
                max: [0, 0, 0],
                center: [0, 0, 0],
                size: [0, 0, 0]
            };
        }
        
        let minX = Infinity, maxX = -Infinity;
        let minY = Infinity, maxY = -Infinity;
        let minZ = Infinity, maxZ = -Infinity;
        
        for (let i = 0; i < vertices.length; i += 3) {
            const x = vertices[i];
            const y = vertices[i + 1];
            const z = vertices[i + 2];
            
            minX = Math.min(minX, x);
            maxX = Math.max(maxX, x);
            minY = Math.min(minY, y);
            maxY = Math.max(maxY, y);
            minZ = Math.min(minZ, z);
            maxZ = Math.max(maxZ, z);
        }
        
        const center = [
            (minX + maxX) / 2,
            (minY + maxY) / 2,
            (minZ + maxZ) / 2
        ];
        
        const size = [
            maxX - minX,
            maxY - minY,
            maxZ - minZ
        ];
        
        return {
            min: [minX, minY, minZ],
            max: [maxX, maxY, maxZ],
            center,
            size
        };
    },
    
    /**
     * Calculate mesh surface area
     * @param {Array} vertices - Mesh vertices
     * @param {Array} indices - Mesh indices
     * @returns {number} Total surface area
     */
    calculateSurfaceArea(vertices, indices) {
        let totalArea = 0;
        
        for (let i = 0; i < indices.length; i += 3) {
            const i1 = indices[i] * 3;
            const i2 = indices[i + 1] * 3;
            const i3 = indices[i + 2] * 3;
            
            const v1 = [vertices[i1], vertices[i1 + 1], vertices[i1 + 2]];
            const v2 = [vertices[i2], vertices[i2 + 1], vertices[i2 + 2]];
            const v3 = [vertices[i3], vertices[i3 + 1], vertices[i3 + 2]];
            
            // Calculate triangle area using cross product
            const edge1 = [v2[0] - v1[0], v2[1] - v1[1], v2[2] - v1[2]];
            const edge2 = [v3[0] - v1[0], v3[1] - v1[1], v3[2] - v1[2]];
            
            const cross = [
                edge1[1] * edge2[2] - edge1[2] * edge2[1],
                edge1[2] * edge2[0] - edge1[0] * edge2[2],
                edge1[0] * edge2[1] - edge1[1] * edge2[0]
            ];
            
            const area = Math.sqrt(cross[0] * cross[0] + cross[1] * cross[1] + cross[2] * cross[2]) / 2;
            totalArea += area;
        }
        
        return totalArea;
    },
    
    // ==================== MESH OPTIMIZATION ====================
    
    /**
     * Remove duplicate vertices
     * @param {Array} vertices - Original vertices
     * @param {Array} indices - Original indices
     * @param {number} tolerance - Tolerance for considering vertices equal
     * @returns {Object} {vertices, indices}
     */
    removeDuplicateVertices(vertices, indices, tolerance = 1e-6) {
        const uniqueVertices = [];
        const vertexMap = new Map();
        const newIndices = [];
        
        // Helper function to create vertex key
        const getKey = (x, y, z) => {
            const tx = Math.round(x / tolerance) * tolerance;
            const ty = Math.round(y / tolerance) * tolerance;
            const tz = Math.round(z / tolerance) * tolerance;
            return `${tx},${ty},${tz}`;
        };
        
        // Process each vertex
        for (let i = 0; i < vertices.length; i += 3) {
            const x = vertices[i];
            const y = vertices[i + 1];
            const z = vertices[i + 2];
            
            const key = getKey(x, y, z);
            
            if (!vertexMap.has(key)) {
                vertexMap.set(key, uniqueVertices.length / 3);
                uniqueVertices.push(x, y, z);
            }
        }
        
        // Update indices
        for (let i = 0; i < indices.length; i++) {
            const oldIndex = indices[i];
            const x = vertices[oldIndex * 3];
            const y = vertices[oldIndex * 3 + 1];
            const z = vertices[oldIndex * 3 + 2];
            
            const key = getKey(x, y, z);
            newIndices.push(vertexMap.get(key));
        }
        
        return {
            vertices: uniqueVertices,
            indices: newIndices
        };
    },
    
    /**
     * Optimize mesh by welding vertices and removing degenerates
     * @param {Array} vertices - Original vertices
     * @param {Array} indices - Original indices
     * @returns {Object} Optimized {vertices, indices}
     */
    optimizeMesh(vertices, indices) {
        // Remove duplicate vertices
        const deduped = this.removeDuplicateVertices(vertices, indices);
        
        // Remove degenerate triangles
        const optimizedIndices = [];
        for (let i = 0; i < deduped.indices.length; i += 3) {
            const i1 = deduped.indices[i];
            const i2 = deduped.indices[i + 1];
            const i3 = deduped.indices[i + 2];
            
            // Skip degenerate triangles (where vertices are the same)
            if (i1 !== i2 && i2 !== i3 && i3 !== i1) {
                optimizedIndices.push(i1, i2, i3);
            }
        }
        
        return {
            vertices: deduped.vertices,
            indices: optimizedIndices
        };
    }
};

export default MeshUtils;
