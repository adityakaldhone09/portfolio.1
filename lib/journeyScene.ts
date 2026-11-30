import * as THREE from "three";
import { projects } from "@/data/projects";

// Shared, mutable state. GSAP ScrollTrigger tweens these numbers; the scene only reads them.
export type JourneyState = {
  create: number;  // 0..1  the sphere is born
  enter: number;   // 0..1  camera dives from far away to the mouth of the bore
  travel: number;  // 0..1  camera flies down the tunnel
  spin: number;    // turns the tunnel has rotated
  stretch: number; // 0..1  pages stretch (warp)
  unroll: number;  // 0..1  cylinder unrolls into a flat rectangle
  view: number;    // 0..1  camera pitches down and lifts to face the rectangle
  fov: number;
  vel: number;     // lenis scroll velocity, speeds up the spin
  dashT: number;   // 0..1  dashboard reveal
};
export const initialState = (): JourneyState => ({ create: 0, enter: 0, travel: 0, spin: 0, stretch: 0, unroll: 0, view: 0, fov: 65, vel: 0, dashT: 0 });

const R = 4;                  // tunnel radius
const L = 140;                // tunnel length
const SPHERE_R = 10;
const RIM = Math.sqrt(SPHERE_R ** 2 - R ** 2); // z where the bore meets the sphere surface
const Z_FAR = 40;             // camera start (outside)
const Z_IN = RIM + 5;         // camera at the mouth of the bore
const Z_END = RIM - L + 6;    // camera at the far end of the tunnel
const CELL_W = 512, CELL_H = 320, COLS = 4, ROWS = 4;
const SNOW = "#FFFAFA";

function wrap(g: CanvasRenderingContext2D, text: string, x: number, y: number, maxW: number, lh: number, maxLines: number) {
  let line = "", n = 0;
  for (const w of text.split(" ")) {
    const t = line ? `${line} ${w}` : w;
    if (g.measureText(t).width > maxW && line) { g.fillText(line, x, y); line = w; y += lh; if (++n >= maxLines) return; } else line = t;
  }
  g.fillText(line, x, y);
}

// One canvas holding a grid of "pages" (project cards); repeated over the tunnel wall.
function makeAtlas(serif: string, sans: string) {
  const c = document.createElement("canvas");
  c.width = CELL_W * COLS; c.height = CELL_H * ROWS;
  const g = c.getContext("2d")!;
  g.fillStyle = SNOW; g.fillRect(0, 0, c.width, c.height);
  for (let r = 0; r < ROWS; r++) for (let col = 0; col < COLS; col++) {
    const p = projects[(col + r) % projects.length];
    const x = col * CELL_W, y = r * CELL_H, tx = x + 34, tw = CELL_W - 68;
    g.fillStyle = p.color; g.fillRect(x + 10, y + 10, CELL_W - 20, CELL_H - 20);
    g.fillStyle = p.ink;
    g.globalAlpha = 0.8; g.font = `600 20px ${sans}`; g.fillText(p.category, tx, y + 56);
    g.globalAlpha = 1; g.font = `600 54px ${serif}`; g.fillText(p.title, tx, y + 130, tw);
    g.globalAlpha = 0.9; g.font = `400 20px ${sans}`; wrap(g, p.summary, tx, y + 178, tw, 28, 3);
    g.globalAlpha = 0.85; g.font = `600 18px ${sans}`; g.fillText(p.stack.join(" / "), tx, y + CELL_H - 36, tw);
    g.globalAlpha = 1;
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  return t;
}

// Tunnel wall: a strip with position = (arc length s, 0, z). The vertex shader bends it into a
// cylinder of curvature k = (1 - unroll) / R, so unroll 1 gives a true flat rectangle.
const vert = /* glsl */ `
uniform float uUnroll, uStretch, uPivot, uR, uTaper, uRim, uLen;
varying vec2 vUv; varying float vDepth;
void main() {
  float t = clamp((uRim - position.z) / uLen, 0.0, 1.0);
  float Re = uR * mix(1.0, 1.0 - 0.72 * smoothstep(0.0, 1.0, t), uTaper); // funnel radius at this depth
  float phi = position.x / uR;
  float a = 1.0 - uUnroll;
  vec3 p = a < 0.002 ? vec3(Re * phi, -Re, position.z)
                     : vec3(Re * sin(phi * a) / a, -Re + Re * (1.0 - cos(phi * a)) / a, position.z);
  p.x *= 1.0 + uStretch * 0.5;
  p.z = uPivot + (p.z - uPivot) * (1.0 + uStretch * 1.5);
  vUv = uv;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}`;
const frag = /* glsl */ `
uniform sampler2D uMap; uniform vec2 uRepeat; uniform float uSpin, uFogNear, uFogFar; uniform vec3 uFog;
varying vec2 vUv; varying float vDepth;
void main() {
  float blur = (1.0 - smoothstep(1.5, 10.0, vDepth)) * 4.0;
  vec4 c = texture2D(uMap, vec2(vUv.x * uRepeat.x + uSpin, vUv.y * uRepeat.y), blur);
  gl_FragColor = vec4(mix(c.rgb, uFog, smoothstep(uFogNear, uFogFar, vDepth)), 1.0);
  #include <colorspace_fragment>
}`;

export function createScene(host: HTMLElement, S: JourneyState, serif: string, sans: string) {
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  host.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(SNOW);
  const camera = new THREE.PerspectiveCamera(S.fov, 1, 0.1, 2000);
  const world = new THREE.Group();
  scene.add(world);

  // Sphere with a bore: a sphere shell with both poles removed, axis along z.
  const hole = Math.asin(R / SPHERE_R);
  const shellGeo = new THREE.SphereGeometry(SPHERE_R, 72, 44, 0, Math.PI * 2, hole, Math.PI - hole * 2);
  const shell = new THREE.Mesh(shellGeo, new THREE.MeshStandardMaterial({ color: "#000080", roughness: 0.35, metalness: 0.1, side: THREE.DoubleSide }));
  const mesh = new THREE.Mesh(shellGeo, new THREE.MeshBasicMaterial({ color: "#ADD8E6", wireframe: true, transparent: true, opacity: 0.22 }));
  mesh.scale.setScalar(1.003);
  shell.rotation.x = mesh.rotation.x = Math.PI / 2;
  world.add(shell, mesh);
  scene.add(new THREE.HemisphereLight("#FFFAFA", "#6D8196", 1.6));
  const sun = new THREE.DirectionalLight("#ADD8E6", 2.2);
  sun.position.set(6, 10, 14);
  scene.add(sun);

  // Tunnel strip
  const U = 160, pos: number[] = [], uvs: number[] = [], idx: number[] = [];
  for (let iv = 0; iv <= 1; iv++) for (let iu = 0; iu <= U; iu++) {
    pos.push((iu / U - 0.5) * Math.PI * 2 * R, 0, RIM - iv * L);
    uvs.push(iu / U, iv);
  }
  for (let iu = 0; iu < U; iu++) { const a = iu, b = iu + 1, c = iu + U + 1, d = iu + U + 2; idx.push(a, b, c, b, d, c); }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(idx);
  const atlas = makeAtlas(serif, sans);
  const tileW = (Math.PI * 2 * R) / (COLS * 2), tileH = tileW * (CELL_H / CELL_W);
  const uniforms = {
    uMap: { value: atlas }, uRepeat: { value: new THREE.Vector2(2, L / tileH / ROWS) },
    uUnroll: { value: 0 }, uTaper: { value: 1 }, uRim: { value: RIM }, uLen: { value: L }, uStretch: { value: 0 }, uPivot: { value: 0 }, uR: { value: R }, uSpin: { value: 0 },
    uFogNear: { value: 8 }, uFogFar: { value: 75 }, uFog: { value: new THREE.Color(SNOW) },
  };
  const tunnel = new THREE.Mesh(geo, new THREE.ShaderMaterial({ uniforms, vertexShader: vert, fragmentShader: frag, side: THREE.DoubleSide }));
  tunnel.frustumCulled = false;
  world.add(tunnel);

  // The one object at the bottom of the funnel (Josh's site has a lemon there).
  const gemGeo = new THREE.IcosahedronGeometry(0.55, 1);
  const gem = new THREE.Mesh(gemGeo, new THREE.MeshStandardMaterial({ color: "#000080", roughness: 0.25, metalness: 0.2, flatShading: true }));
  const gemWire = new THREE.Mesh(gemGeo, new THREE.MeshBasicMaterial({ color: "#ADD8E6", wireframe: true }));
  gemWire.scale.setScalar(1.02);
  gem.add(gemWire);
  gem.position.set(0, 0, RIM - L + 3);
  world.add(gem);

  const clock = new THREE.Clock();
  let extra = 0, boost = 0;
  const resize = () => {
    renderer.setSize(host.clientWidth, host.clientHeight);
    camera.aspect = host.clientWidth / host.clientHeight;
    camera.updateProjectionMatrix();
  };
  window.addEventListener("resize", resize);
  resize();

  const render = () => {
    const dt = Math.min(clock.getDelta(), 0.05);
    boost += (S.vel - boost) * 0.1;
    S.vel *= 0.92;
    extra += (dt * 0.03 + boost * 0.0002) * (1 - S.unroll); // idle drift + scroll-speed spin, frozen once flat
    const z = Z_FAR + (Z_IN - Z_FAR) * S.enter + (Z_END - Z_IN) * S.travel;
    camera.position.set(0, 13 * S.view, z);
    camera.rotation.set((-Math.PI / 2) * S.view, 0, 0);
    if (camera.fov !== S.fov) { camera.fov = S.fov; camera.updateProjectionMatrix(); }
    world.visible = S.create > 0.001;
    world.scale.setScalar(Math.max(S.create, 0.001));
    world.rotation.z = (1 - S.create) * Math.PI;
    uniforms.uUnroll.value = S.unroll;
    uniforms.uStretch.value = S.stretch;
    uniforms.uPivot.value = z;
    uniforms.uSpin.value = S.spin + extra;
    uniforms.uTaper.value = 1 - S.unroll;
    gem.rotation.y += dt * 0.8; gem.rotation.x += dt * 0.3;
    gem.visible = S.unroll < 0.5;
    uniforms.uFogNear.value = 8 + 492 * S.unroll;
    uniforms.uFogFar.value = 75 + 825 * S.unroll;
    renderer.render(scene, camera);
  };

  const dispose = () => {
    window.removeEventListener("resize", resize);
    shellGeo.dispose(); gemGeo.dispose(); (gem.material as THREE.Material).dispose(); (gemWire.material as THREE.Material).dispose(); geo.dispose(); atlas.dispose();
    (shell.material as THREE.Material).dispose(); (mesh.material as THREE.Material).dispose(); (tunnel.material as THREE.Material).dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
  return { render, dispose };
}
