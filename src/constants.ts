// Graphics constants
export const PrimitiveType = {
  POINTS: 0,
  LINES: 1,
  LINE_LOOP: 2,
  LINE_STRIP: 3,
  TRIANGLES: 4,
  TRIANGLE_STRIP: 5,
  TRIANGLE_FAN: 6
} as const;

export const BufferUsage = {
  STATIC_DRAW: 0,
  DYNAMIC_DRAW: 1,
  STREAM_DRAW: 2
} as const;

export const TextureFilter = {
  NEAREST: 0,
  LINEAR: 1,
  NEAREST_MIPMAP_NEAREST: 2,
  LINEAR_MIPMAP_NEAREST: 3,
  NEAREST_MIPMAP_LINEAR: 4,
  LINEAR_MIPMAP_LINEAR: 5
} as const;

export const TextureWrap = {
  REPEAT: 0,
  CLAMP_TO_EDGE: 1,
  MIRRORED_REPEAT: 2
} as const;

// Shader presets
export const ShaderPresets = {
  BASIC_VERTEX: `#version 300 es
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec2 aTexCoord;

uniform mat4 uModel;
uniform mat4 uView;
uniform mat4 uProjection;

out vec3 vNormal;
out vec2 vTexCoord;

void main() {
  gl_Position = uProjection * uView * uModel * vec4(aPosition, 1.0);
  vNormal = mat3(uModel) * aNormal;
  vTexCoord = aTexCoord;
}`,

  BASIC_FRAGMENT: `#version 300 es
precision highp float;

in vec3 vNormal;
in vec2 vTexCoord;

uniform vec3 uColor;
uniform sampler2D uTexture;

out vec4 fragColor;

void main() {
  vec4 texColor = texture(uTexture, vTexCoord);
  fragColor = vec4(uColor * texColor.rgb, texColor.a);
}`
};
