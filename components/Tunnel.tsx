"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import * as THREE from "three";
import { projects, type Project } from "@/data/projects";

const RINGS = 18;
const PER_RING = 8;
const RADIUS = 5.2;
const SPACING = 3.4;
const TOTAL = RINGS * SPACING;
const TILE_W = 3.4;
const TILE_H = 2.1;
const PAPER = "#FFFAFA";

// Deterministic jitter so the vortex looks hand-scattered but never changes between renders.
const rand = (n: number) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
const sstep = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

function wrapText(g: CanvasRenderingContext2D, text: string, x: number, y: number, maxW: number, lineH: number, maxLines: number) {
  let line = "";
  let n = 0;
  for (const word of text.split(" ")) {
    const test = line ? `${line} ${word}` : word;
    if (g.measureText(test).width > maxW && line) {
      g.fillText(line, x, y);
      line = word;
      y += lineH;
      if (++n >= maxLines) return;
    } else line = test;
  }
  g.fillText(line, x, y);
}

function makeTexture(p: Project, serif: string, sans: string) {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 640;
  const g = c.getContext("2d")!;
  g.fillStyle = p.color;
  g.fillRect(0, 0, c.width, c.height);
  g.fillStyle = p.ink;
  g.strokeStyle = p.ink;
  g.globalAlpha = 0.18;
  g.lineWidth = 2;
  g.strokeRect(1, 1, 1022, 638);
  g.globalAlpha = 0.8;
  g.font = `600 24px ${sans}`;
  g.fillText(p.category.toUpperCase(), 56, 84);
  g.globalAlpha = 1;
  g.font = `600 96px ${serif}`;
  g.fillText(p.title, 56, 250, 912);
  g.globalAlpha = 0.35;
  g.fillRect(56, 290, 912, 2);
  g.globalAlpha = 0.9;
  g.font = `400 30px ${sans}`;
  wrapText(g, p.summary, 56, 350, 912, 42, 3);
  g.globalAlpha = 0.85;
  g.font = `600 24px ${sans}`;
  g.fillText(p.stack.join("  /  "), 56, 540, 912);
  g.globalAlpha = 0.55;
  g.font = `500 22px ${sans}`;
  g.fillText(p.repo ? `github.com/adityakaldhone09/${p.repo}` : "github.com/adityakaldhone09", 56, 586, 912);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function init(el: HTMLElement, go: (slug: string) => void, serif: string, sans: string) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  el.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const bg = new THREE.Color(PAPER);
  scene.background = bg;
  scene.fog = new THREE.Fog(bg, 10, 50); // far tiles dissolve into the page colour
  const camera = new THREE.PerspectiveCamera(70, 1, 0.1, 100);

  const textures = projects.map((p) => makeTexture(p, serif, sans));
  const geometry = new THREE.PlaneGeometry(TILE_W, TILE_H);
  const tunnel = new THREE.Group();
  const rings: THREE.Group[] = [];
  const tiles: THREE.Mesh[] = [];
  const mats: THREE.MeshBasicMaterial[] = [];

  for (let i = 0; i < RINGS; i++) {
    const ring = new THREE.Group();
    ring.position.z = -i * SPACING;
    ring.rotation.z = i * 0.32; // spiral twist from ring to ring
    for (let k = 0; k < PER_RING; k++) {
      const n = i * PER_RING + k;
      const idx = n % projects.length;
      const pivot = new THREE.Group();
      pivot.rotation.z = (k / PER_RING) * Math.PI * 2 + (rand(n) - 0.5) * 0.3;
      const mat = new THREE.MeshBasicMaterial({ map: textures[idx], transparent: true });
      mats.push(mat);
      const mesh = new THREE.Mesh(geometry, mat);
      mesh.position.set(0, -(RADIUS + (rand(n + 9) - 0.5) * 1.4), (rand(n + 3) - 0.5) * 1.4);
      mesh.rotation.x = -Math.PI / 2;
      mesh.rotation.y = (rand(n + 5) - 0.5) * 0.35;
      mesh.rotation.z = (rand(n + 11) - 0.5) * 0.6; // the loose tilt of each card
      const base = 0.8 + rand(n + 7) * 0.55;
      mesh.scale.setScalar(base);
      mesh.userData = { slug: projects[idx].slug, base };
      pivot.add(mesh);
      ring.add(pivot);
      tiles.push(mesh);
    }
    rings.push(ring);
    tunnel.add(ring);
  }
  scene.add(tunnel);

  // Motion: drift + drag + page scroll. No wheel hijack, so the page still scrolls normally.
  let offset = 0;
  let current = 0;
  let down = false;
  let inside = false;
  let moved = 0;
  let lastY = 0;
  let hovered: THREE.Object3D | null = null;
  const mouse = new THREE.Vector2();
  const parallax = new THREE.Vector2();
  const raycaster = new THREE.Raycaster();

  const onDown = (e: PointerEvent) => { down = true; moved = 0; lastY = e.clientY; };
  const onMove = (e: PointerEvent) => {
    const r = el.getBoundingClientRect();
    mouse.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    inside = true;
    if (!down) return;
    const dy = e.clientY - lastY;
    lastY = e.clientY;
    moved += Math.abs(dy);
    offset -= dy * 0.03;
  };
  const onUp = () => {
    if (down && moved < 6 && hovered) go(hovered.userData.slug);
    down = false;
  };
  const onLeave = () => { inside = false; down = false; hovered = null; };
  const resize = () => {
    renderer.setSize(el.clientWidth, el.clientHeight);
    camera.aspect = el.clientWidth / el.clientHeight;
    camera.updateProjectionMatrix();
  };
  el.addEventListener("pointerdown", onDown);
  el.addEventListener("pointermove", onMove);
  el.addEventListener("pointerup", onUp);
  el.addEventListener("pointerleave", onLeave);
  const ro = new ResizeObserver(resize);
  ro.observe(el);
  resize();

  const clock = new THREE.Clock();
  let raf = 0;
  const tick = () => {
    const dt = Math.min(clock.getDelta(), 0.05);
    if (!reduce && !down) offset += dt * 0.5;
    current += (offset + window.scrollY * 0.012 - current) * 0.07;
    camera.position.z = -current;
    tunnel.rotation.z = current * 0.05;
    parallax.lerp(mouse, 0.05);
    camera.rotation.y = -parallax.x * 0.12;
    camera.rotation.x = parallax.y * 0.08;

    for (const ring of rings) {
      const d = ring.position.z - camera.position.z;
      if (d > SPACING) ring.position.z -= TOTAL;
      else if (d < SPACING - TOTAL) ring.position.z += TOTAL;
    }

    hovered = null;
    if (inside) {
      raycaster.setFromCamera(mouse, camera);
      hovered = raycaster.intersectObjects(tiles, false)[0]?.object ?? null;
    }
    el.style.cursor = hovered ? "pointer" : down ? "grabbing" : "grab";

    tiles.forEach((m, i) => {
      const rz = (m.parent!.parent as THREE.Object3D).position.z + m.position.z;
      mats[i].opacity = sstep(0.5, 2.5, camera.position.z - rz); // tiles fade as they pass the camera
      const goal = m.userData.base * (m === hovered ? 1.12 : 1);
      m.scale.setScalar(m.scale.x + (goal - m.scale.x) * 0.15);
    });

    renderer.render(scene, camera);
    raf = requestAnimationFrame(tick);
  };
  tick();

  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    el.removeEventListener("pointerdown", onDown);
    el.removeEventListener("pointermove", onMove);
    el.removeEventListener("pointerup", onUp);
    el.removeEventListener("pointerleave", onLeave);
    geometry.dispose();
    mats.forEach((m) => m.dispose());
    textures.forEach((t) => t.dispose());
    renderer.dispose();
    renderer.domElement.remove();
  };
}

export default function Tunnel() {
  const host = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const el = host.current!;
    let cleanup = () => {};
    let dead = false;
    (async () => {
      // Canvas text needs the real next/font families, loaded before the textures are drawn.
      const css = getComputedStyle(document.documentElement);
      const serif = css.getPropertyValue("--font-serif").trim() || "serif";
      const sans = css.getPropertyValue("--font-sans").trim() || "sans-serif";
      await Promise.all([document.fonts.load(`600 40px ${serif}`), document.fonts.load(`500 20px ${sans}`)]);
      if (!dead) cleanup = init(el, (slug) => router.push(`/projects/${slug}`), serif, sans);
    })();
    return () => { dead = true; cleanup(); };
  }, [router]);

  return <div ref={host} className="tunnel" aria-hidden="true" />;
}
