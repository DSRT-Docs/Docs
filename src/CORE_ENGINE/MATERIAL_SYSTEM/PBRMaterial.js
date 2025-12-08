/**
 * PBRMaterial.js
 * Standard metallic-roughness PBR material.
 *
 * Supports:
 *  - baseColor (vec4)
 *  - metallic (float)
 *  - roughness (float)
 *  - normalMap
 *  - occlusionMap
 *  - emissive (vec3)
 *
 * Simple shader used as default; you should provide more advanced shaders via ShaderGraph or shader chunks.
 */

import { Material } from './Material.js';

export class PBRMaterial extends Material {
  constructor(opts = {}) {
    super({ name: opts.name || 'PBRMaterial', transparent: !!opts.transparent, defines: opts.defines || {} });

    // Base properties
    this.setUniform('u_baseColor', opts.baseColor || [1,1,1,1]);
    this.setUniform('u_metallic', opts.metallic !== undefined ? opts.metallic : 0.0);
    this.setUniform('u_roughness', opts.roughness !== undefined ? opts.roughness : 0.5);
    this.setUniform('u_emissive', opts.emissive || [0,0,0]);
    this.setUniform('u_occlusionStrength', opts.occlusionStrength !== undefined ? opts.occlusionStrength : 1.0);

    // Textures (descriptors to be resolved by TextureSampler/backend)
    if (opts.baseColorTexture) this.setTexture('u_baseColorTex', opts.baseColorTexture);
    if (opts.normalTexture) this.setTexture('u_normalTex', opts.normalTexture);
    if (opts.metallicRoughnessTexture) this.setTexture('u_metallicRoughnessTex', opts.metallicRoughnessTexture);
    if (opts.occlusionTexture) this.setTexture('u_occlusionTex', opts.occlusionTexture);
    if (opts.emissiveTexture) this.setTexture('u_emissiveTex', opts.emissiveTexture);

    // Enable shader defines based on textures
    if (this.textures.has('u_normalTex')) this.setDefine('USE_NORMAL_MAP', 1);
    if (this.textures.has('u_baseColorTex')) this.setDefine('USE_BASECOLORMAP', 1);
    if (this.textures.has('u_metallicRoughnessTex')) this.setDefine('USE_METALROUGHNESS_MAP', 1);
    if (this.textures.has('u_occlusionTex')) this.setDefine('USE_OCCLUSION_MAP', 1);
    if (this.textures.has('u_emissiveTex')) this.setDefine('USE_EMISSIVE_MAP', 1);
  }

  getDefaultFragmentShader() {
    // Minimal PBR-like shader (not physically complete) as a starting point.
    return `#version 300 es
    precision highp float;

    in vec3 v_normal;
    in vec2 v_uv;
    in vec3 v_world;

    uniform vec4 u_baseColor;
    uniform float u_metallic;
    uniform float u_roughness;
    uniform vec3 u_emissive;
    uniform float u_occlusionStrength;

    // Texture samplers (backend must bind these)
    uniform sampler2D u_baseColorTex;
    uniform sampler2D u_normalTex;
    uniform sampler2D u_metallicRoughnessTex;
    uniform sampler2D u_occlusionTex;
    uniform sampler2D u_emissiveTex;

    out vec4 outColor;

    // Simple lambert + fresnel-ish approx
    void main() {
      vec3 N = normalize(v_normal);
      vec3 V = normalize(-v_world); // assume camera at origin in world-space for basic
      vec3 base = u_baseColor.rgb;
      float alpha = u_baseColor.a;

      #ifdef USE_BASECOLORMAP
        base *= texture(u_baseColorTex, v_uv).rgb;
      #endif

      // direct sunlight approximation
      vec3 L = normalize(vec3(0.5, 0.7, 0.2));
      float NdotL = max(dot(N, L), 0.0);

      // simple diffuse/specular blend using metallic factor
      vec3 diffuse = (1.0 - u_metallic) * base / 3.14159265;
      vec3 F0 = mix(vec3(0.04), base, u_metallic);

      // Cook-Torrance-like rough specular approximation
      float roughSq = max(u_roughness * u_roughness, 0.001);
      float NdotV = max(dot(N, V), 0.0001);
      float NdotH = max(dot(N, normalize(V + L)), 0.0);
      float D = (roughSq / (3.14159265 * pow((NdotH * NdotH * (roughSq - 1.0) + 1.0), 2.0)));
      vec3 spec = F0 * D;

      vec3 color = (diffuse + spec) * NdotL;

      #ifdef USE_EMISSIVE_MAP
        color += texture(u_emissiveTex, v_uv).rgb * u_emissive;
      #else
        color += u_emissive;
      #endif

      outColor = vec4(color, alpha);
    }`;
  }
}
