import * as THREE from "three";
import { projects } from "@/data/projects";

// Shared, mutable state. GSAP ScrollTrigger tweens these numbers; the scene only reads them.
export type JourneyState = {
  create: number;  // 0..1  the sphere is born
  enter: number;   // 0..1  camera dives from far away to the mouth of the bore
  travel: number;  // 0..1  camera flies along the curved tunnel
  spin: number;    // turns the tunnel has rotated
  stretch: number; // 0..1  pages stretch (warp)
  unroll: number;  // 0..1  tube opens into a flat rectangle
  view: number;    // 0..1  camera moves in front of the rectangle
  fov: number;
  vel: number;     // lenis scroll velocity, speeds up the spin
  dashT: number;   // 0..1  dashboard reveal
};
export const initialState = (): JourneyState => ({ create: 0, enter: 0, travel: 0, spin: 0, stretch: 0, unroll: 0, view: 0, fov: 65, vel: 0, dashT: 0 });

const R = 4;                  // tube radius (equals the sphere's hole radius)
const SPHERE_R = 10;
const RIM = Math.sqrt(SPHERE_R ** 2 - R ** 2); // z where the bore meets the sphere surface
const Z_FAR = 40;             // camera start (outside)
const Z_IN = RIM + 1;         // camera at the mouth of the bore = start of the curve
const U_MAX = 0.93;           // how far along the curve the camera travels
const FINAL_DIST = 17;        // camera distance from the final flat rectangle
const ROWS = 260, SEG = 96;   // tube resolution
const CELL_W = 512, CELL_H = 320, COLS = 4, GRID_ROWS = 4;
const SNOW = "#FFFAFA";

// Centre line: straight through the sphere's bore, then a smooth sweep up and to the right (your sketch).
const PATH: [number, number, number][] = [
  [0, 0, Z_IN], [0, 0, 0], [0, 0, -RIM - 4],
  [3, 1, -RIM - 12], [11, 4, -RIM - 22], [22, 9, -RIM - 27], [34, 15, -RIM - 27],
];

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
  c.width = CELL_W * COLS; c.height = CELL_H * GRID_ROWS;
  const g = c.getContext("2d")!;
  g.fillStyle = SNOW; g.fillRect(0, 0, c.width, c.height);
  for (let r = 0; r < GRID_ROWS; r++) for (let col = 0; col < COLS; col++) {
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

// A tube of constant radius swept along the curve, kept level (no twist). Every vertex also stores
// where it sits on the final flat rectangle (aFlat); the shader blends between the two.
function buildTube(curve: THREE.CatmullRomCurve3, len: number, end: THREE.Vector3) {
  const up = new THREE.Vector3(0, 1, 0);
  const pos: number[] = [], flat: number[] = [], uvs: number[] = [], idx: number[] = [];
  for (let i = 0; i <= ROWS; i++) {
    const v = i / ROWS;
    const P = curve.getPointAt(v), t = curve.getTangentAt(v);
    const n = up.clone().addScaledVector(t, -up.dot(t)).normalize();
    const right = new THREE.Vector3().crossVectors(t, n);
    for (let j = 0; j <= SEG; j++) {
      const a = j / SEG, phi = (a - 0.5) * Math.PI * 2;
      const s = Math.sin(phi) * R, c = -Math.cos(phi) * R; // phi = 0 is the floor, the seam is the ceiling
      pos.push(P.x + s * right.x + c * n.x, P.y + s * right.y + c * n.y, P.z + s * right.z + c * n.z);
      flat.push(end.x + R * phi, end.y + (v - U_MAX) * len, end.z);
      uvs.push(a, v);
    }
  }
  for (let i = 0; i < ROWS; i++) for (let j = 0; j < SEG; j++) {
    const a = i * (SEG + 1) + j, b = a + 1, c = a + SEG + 1, d = c + 1;
    idx.push(a, b, c, b, d, c);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("aFlat", new THREE.Float32BufferAttribute(flat, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(idx);
  return geo;
}

const vert = /* glsl */ `
attribute vec3 aFlat;
uniform float uUnroll, uStretch, uCx;
varying vec2 vUv; varying float vDepth;
void main() {
  // The far end opens first, the start last, so the tube peels open along its length.
  float e = smoothstep(0.0, 1.0, clamp(uUnroll * 1.4 - (1.0 - uv.y) * 0.4, 0.0, 1.0));
  vec3 f = aFlat;
  f.x = uCx + (f.x - uCx) * (1.0 + uStretch * 0.5); // the rectangle widens as pages stretch
  vec3 p = mix(position, f, e);
  vUv = uv;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}`;
const frag = /* glsl */ `
uniform sampler2D uMap; uniform vec2 uRepeat; uniform float uSpin, uStretch, uFogNear, uFogFar; uniform vec3 uFog;
varying vec2 vUv; varying float vDepth;
void main() {
  float blur = (1.0 - smoothstep(1.5, 10.0, vDepth)) * 4.0; // near tiles are soft, like depth of field
  vec2 st = vec2(vUv.x * uRepeat.x + uSpin, vUv.y * uRepeat.y * (1.0 - 0.5 * uStretch)); // stretched pages
  vec4 c = texture2D(uMap, st, blur);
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
  const wire = new THREE.Mesh(shellGeo, new THREE.MeshBasicMaterial({ color: "#ADD8E6", wireframe: true, transparent: true, opacity: 0.22 }));
  wire.scale.setScalar(1.003);
  shell.rotation.x = wire.rotation.x = Math.PI / 2;
  world.add(shell, wire);
  scene.add(new THREE.HemisphereLight("#FFFAFA", "#6D8196", 1.6));
  const sun = new THREE.DirectionalLight("#ADD8E6", 2.2);
  sun.position.set(6, 10, 14);
  scene.add(sun);

  // Curved tunnel
  const curve = new THREE.CatmullRomCurve3(PATH.map(([x, y, z]) => new THREE.Vector3(x, y, z)), false, "centripetal");
  const len = curve.getLength();
  const end = curve.getPointAt(U_MAX);
  const geo = buildTube(curve, len, end);
  const atlas = makeAtlas(serif, sans);
  const tileW = (Math.PI * 2 * R) / (COLS * 2), tileH = tileW * (CELL_H / CELL_W);
  const uniforms = {
    uMap: { value: atlas }, uRepeat: { value: new THREE.Vector2(2, len / tileH / GRID_ROWS) },
    uUnroll: { value: 0 }, uStretch: { value: 0 }, uCx: { value: end.x }, uSpin: { value: 0 },
    uFogNear: { value: 8 }, uFogFar: { value: 75 }, uFog: { value: new THREE.Color(SNOW) },
  };
  const tunnel = new THREE.Mesh(geo, new THREE.ShaderMaterial({ uniforms, vertexShader: vert, fragmentShader: frag, side: THREE.DoubleSide }));
  tunnel.frustumCulled = false;
  world.add(tunnel);

  // The one object at the end of the tube.
  const gemGeo = new THREE.IcosahedronGeometry(0.55, 1);
  const gem = new THREE.Mesh(gemGeo, new THREE.MeshStandardMaterial({ color: "#000080", roughness: 0.25, metalness: 0.2, flatShading: true }));
  const gemWire = new THREE.Mesh(gemGeo, new THREE.MeshBasicMaterial({ color: "#ADD8E6", wireframe: true }));
  gemWire.scale.setScalar(1.02);
  gem.add(gemWire);
  gem.position.copy(curve.getPointAt(0.975));
  world.add(gem);

  const finalPos = new THREE.Vector3(end.x, end.y, end.z + FINAL_DIST); // in front of the flat rectangle
  const finalQuat = new THREE.Quaternion();                              // looking straight down -z
  const posA = new THREE.Vector3(), look = new THREE.Vector3();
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

    // Camera: dive in along the axis, ride the curve looking along its tangent, then settle in front of the rectangle.
    const zEnter = Z_FAR + (Z_IN - Z_FAR) * S.enter;
    if (S.travel <= 0.0001) { posA.set(0, 0, zEnter); look.set(0, 0, zEnter - 1); }
    else { const u = S.travel * U_MAX; curve.getPointAt(u, posA); curve.getPointAt(Math.min(1, u + 0.012), look); }
    camera.position.copy(posA);
    camera.lookAt(look);
    if (S.view > 0) { camera.position.lerp(finalPos, S.view); camera.quaternion.slerp(finalQuat, S.view); }
    if (camera.fov !== S.fov) { camera.fov = S.fov; camera.updateProjectionMatrix(); }

    world.visible = S.create > 0.001;
    world.scale.setScalar(Math.max(S.create, 0.001));
    world.rotation.z = (1 - S.create) * Math.PI;
    gem.rotation.y += dt * 0.8; gem.rotation.x += dt * 0.3;
    gem.visible = S.unroll < 0.5;
    uniforms.uUnroll.value = S.unroll;
    uniforms.uStretch.value = S.stretch;
    uniforms.uSpin.value = S.spin + extra;
    uniforms.uFogNear.value = 8 + 492 * S.unroll;
    uniforms.uFogFar.value = 75 + 825 * S.unroll;
    renderer.render(scene, camera);
  };

  const dispose = () => {
    window.removeEventListener("resize", resize);
    shellGeo.dispose(); geo.dispose(); atlas.dispose(); gemGeo.dispose();
    [shell, wire, tunnel, gem, gemWire].forEach((m) => (m.material as THREE.Material).dispose());
    renderer.dispose();
    renderer.domElement.remove();
  };
  return { render, dispose };
}
