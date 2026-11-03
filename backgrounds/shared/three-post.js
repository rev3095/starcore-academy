// Minimal post-processing helper: render a 3D scene into a texture,
// then draw it through one full-screen fragment shader (pixelate / LED / ASCII).
import * as THREE from 'three';
import { DPR } from './brand.js';

// Raw sRGB 0..1 (the post shaders write colors straight to the screen, no color management).
export const hexToVec3 = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  return new THREE.Vector3(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255);
};

// Compact ordered-dither helpers shared by the shaders.
export const GLSL_COMMON = /* glsl */`
  float bayer2(vec2 a) { a = floor(a); return fract(dot(a, vec2(0.5, a.y * 0.75))); }
  float bayer4(vec2 a) { return bayer2(0.5 * a) * 0.25 + bayer2(a); }
  float bayer8(vec2 a) { return bayer4(0.5 * a) * 0.25 + bayer2(a); }
  float hash21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
`;

export function createPost(canvas, fragmentShader, uniforms = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(DPR);
  renderer.setClearColor(0x000000, 0);

  const target = new THREE.WebGLRenderTarget(1, 1, { depthBuffer: true });
  const post = new THREE.ShaderMaterial({
    uniforms: {
      tScene: { value: target.texture },
      uRes: { value: new THREE.Vector2(1, 1) },
      uMouse: { value: new THREE.Vector2(-9999, -9999) },
      uTime: { value: 0 },
      uDpr: { value: DPR },
      ...uniforms,
    },
    vertexShader: /* glsl */`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
    fragmentShader,
    depthTest: false,
    depthWrite: false,
  });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), post);
  const postScene = new THREE.Scene();
  postScene.add(quad);
  const postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  function resize(camera) {
    const w = innerWidth, h = innerHeight;
    renderer.setSize(w, h, false);
    target.setSize(Math.floor(w * DPR), Math.floor(h * DPR));
    post.uniforms.uRes.value.set(w * DPR, h * DPR);
    if (camera) { camera.aspect = w / h; camera.updateProjectionMatrix(); }
  }

  function render(scene, camera, { time, mouseX, mouseY, mouseActive }) {
    post.uniforms.uTime.value = time;
    post.uniforms.uMouse.value.set(
      mouseActive ? mouseX * DPR : -9999,
      mouseActive ? (innerHeight - mouseY) * DPR : -9999,
    );
    renderer.setRenderTarget(target);
    renderer.setClearColor(0x000000, 0);
    renderer.clear();
    renderer.render(scene, camera);
    renderer.setRenderTarget(null);
    renderer.render(postScene, postCam);
  }

  return { renderer, target, post, resize, render };
}

export function starShape(outer = 1, inner = 0.45, points = 5) {
  const s = new THREE.Shape();
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 ? inner : outer;
    const a = Math.PI / 2 + (i * Math.PI) / points;
    const x = Math.cos(a) * r, y = Math.sin(a) * r;
    i ? s.lineTo(x, y) : s.moveTo(x, y);
  }
  s.closePath();
  return s;
}

// STARCORE diamond symbol: square pyramid on top, inverted pyramid below, with the "smile" gap.
export function makeGem(material) {
  const g = new THREE.Group();
  const top = new THREE.Mesh(new THREE.ConeGeometry(1.25, 1.55, 4, 1), material);
  top.position.y = 0.95;
  const bottom = new THREE.Mesh(new THREE.ConeGeometry(1.25, 1.9, 4, 1), material);
  bottom.rotation.x = Math.PI;
  bottom.position.y = -0.95;
  g.add(top, bottom);
  return g;
}
