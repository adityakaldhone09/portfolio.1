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
const MAX_TRAVEL = TOTAL - SPACING * 2;
const TILE_W = 3.4;
const TILE_H = 2.1;
const PAPER = "#FFFAFA";

// Deterministic jitter keeps the scene stable across mounts and renders.
const rand = (n: number) => {
  const x = Math.sin(n * 127.1) * 43758.5453;
  return x - Math.floor(x);
};
const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const sstep = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

function wrapText(
  context: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines: number,
) {
  let line = "";
  let lineCount = 0;
  for (const word of text.split(" ")) {
    const candidate = line ? `${line} ${word}` : word;
    if (context.measureText(candidate).width > maxWidth && line) {
      context.fillText(line, x, y);
      line = word;
      y += lineHeight;
      lineCount += 1;
      if (lineCount >= maxLines) return;
    } else {
      line = candidate;
    }
  }
  if (line && lineCount < maxLines) context.fillText(line, x, y);
}

function makeTexture(project: Project, serif: string, sans: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 640;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Could not create the project card canvas context.");

  context.fillStyle = project.color;
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.strokeStyle = project.ink;
  context.globalAlpha = 0.18;
  context.lineWidth = 2;
  context.strokeRect(1, 1, 1022, 638);
  context.fillStyle = project.ink;
  context.globalAlpha = 0.8;
  context.font = `600 24px ${sans}`;
  context.fillText(project.category.toUpperCase(), 56, 84, 900);
  context.globalAlpha = 1;
  context.font = `600 96px ${serif}`;
  context.fillText(project.title, 56, 250, 912);
  context.globalAlpha = 0.35;
  context.fillRect(56, 290, 912, 2);
  context.globalAlpha = 0.9;
  context.font = `400 30px ${sans}`;
  wrapText(context, project.summary, 56, 350, 912, 42, 3);
  context.globalAlpha = 0.85;
  context.font = `600 24px ${sans}`;
  context.fillText(project.stack.join("  /  "), 56, 540, 912);
  context.globalAlpha = 0.55;
  context.font = `500 22px ${sans}`;
  context.fillText(`github.com/adityakaldhone09`, 56, 586, 912);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function init(
  element: HTMLElement,
  navigateToProject: (slug: string) => void,
  serif: string,
  sans: string,
) {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
  } catch {
    element.classList.add("tunnel-unavailable");
    return () => element.classList.remove("tunnel-unavailable");
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  element.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const background = new THREE.Color(PAPER);
  scene.background = background;
  scene.fog = new THREE.Fog(background, 10, 50);

  const camera = new THREE.PerspectiveCamera(70, 1, 0.1, 100);
  const textures = projects.map((project) => makeTexture(project, serif, sans));
  const geometry = new THREE.PlaneGeometry(TILE_W, TILE_H);
  const tunnel = new THREE.Group();
  const rings: THREE.Group[] = [];
  const tiles: THREE.Mesh[] = [];
  const materials: THREE.MeshBasicMaterial[] = [];

  for (let ringIndex = 0; ringIndex < RINGS; ringIndex += 1) {
    const ring = new THREE.Group();
    ring.position.z = -ringIndex * SPACING;
    ring.rotation.z = ringIndex * 0.32;

    for (let tileIndex = 0; tileIndex < PER_RING; tileIndex += 1) {
      const index = ringIndex * PER_RING + tileIndex;
      const project = projects[index % projects.length];
      const pivot = new THREE.Group();
      pivot.rotation.z = (tileIndex / PER_RING) * Math.PI * 2 + (rand(index) - 0.5) * 0.3;

      const material = new THREE.MeshBasicMaterial({
        map: textures[index % textures.length],
        transparent: true,
      });
      materials.push(material);

      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(
        0,
        -(RADIUS + (rand(index + 9) - 0.5) * 1.4),
        (rand(index + 3) - 0.5) * 1.4,
      );
      mesh.rotation.x = -Math.PI / 2;
      mesh.rotation.y = (rand(index + 5) - 0.5) * 0.35;
      mesh.rotation.z = (rand(index + 11) - 0.5) * 0.6;
      const baseScale = 0.8 + rand(index + 7) * 0.55;
      mesh.scale.setScalar(baseScale);
      mesh.userData = { slug: project.slug, baseScale };

      pivot.add(mesh);
      ring.add(pivot);
      tiles.push(mesh);
    }

    rings.push(ring);
    tunnel.add(ring);
  }
  scene.add(tunnel);

  // The section has a finite scroll range. Scroll changes the target progress;
  // this scene never consumes wheel input or creates its own scroll system.
  const journey = element.closest<HTMLElement>(".hero");
  let targetProgress = 0;
  let currentProgress = 0;
  let visible = false;
  let pointerDown = false;
  let pointerTravel = 0;
  let hovered: THREE.Object3D | null = null;
  const mouse = new THREE.Vector2();
  const parallax = new THREE.Vector2();
  const raycaster = new THREE.Raycaster();

  const updateScrollProgress = () => {
    if (!journey || reducedMotion) {
      targetProgress = 0;
      return;
    }
    const headerHeight = Number.parseFloat(
      getComputedStyle(document.documentElement).getPropertyValue("--header-height"),
    ) || 72;
    const distance = Math.max(1, journey.offsetHeight - element.clientHeight);
    const traveled = headerHeight - journey.getBoundingClientRect().top;
    targetProgress = clamp01(traveled / distance);
  };

  const onPointerDown = (event: PointerEvent) => {
    pointerDown = true;
    pointerTravel = 0;
    element.setPointerCapture?.(event.pointerId);
  };
  const onPointerMove = (event: PointerEvent) => {
    const bounds = element.getBoundingClientRect();
    mouse.set(
      ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
      -((event.clientY - bounds.top) / bounds.height) * 2 + 1,
    );
    if (pointerDown) pointerTravel += Math.abs(event.movementX) + Math.abs(event.movementY);
  };
  const onPointerUp = () => {
    if (pointerDown && pointerTravel < 8 && hovered) {
      navigateToProject(String(hovered.userData.slug));
    }
    pointerDown = false;
  };
  const onPointerCancel = () => {
    pointerDown = false;
    pointerTravel = 0;
  };
  const onPointerLeave = () => {
    hovered = null;
    element.style.cursor = "default";
  };

  const resize = () => {
    const width = Math.max(1, element.clientWidth);
    const height = Math.max(1, element.clientHeight);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };

  updateScrollProgress();
  window.addEventListener("scroll", updateScrollProgress, { passive: true });
  window.addEventListener("resize", updateScrollProgress, { passive: true });
  element.addEventListener("pointerdown", onPointerDown);
  element.addEventListener("pointermove", onPointerMove);
  element.addEventListener("pointerup", onPointerUp);
  element.addEventListener("pointercancel", onPointerCancel);
  element.addEventListener("pointerleave", onPointerLeave);

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(element);
  resize();

  let animationFrame = 0;
  const renderFrame = () => {
    if (!visible) {
      animationFrame = 0;
      return;
    }

    currentProgress += (targetProgress - currentProgress) * (reducedMotion ? 1 : 0.09);
    if (Math.abs(targetProgress - currentProgress) < 0.0005) currentProgress = targetProgress;

    const cameraTravel = currentProgress * MAX_TRAVEL;
    camera.position.z = -cameraTravel;
    if (!reducedMotion) {
      tunnel.rotation.z = cameraTravel * 0.035;
      parallax.lerp(mouse, 0.045);
      camera.rotation.y = -parallax.x * 0.1;
      camera.rotation.x = parallax.y * 0.065;
    }

    hovered = null;
    if (element.matches(":hover")) {
      raycaster.setFromCamera(mouse, camera);
      hovered = raycaster.intersectObjects(tiles, false)[0]?.object ?? null;
    }
    element.style.cursor = hovered ? "pointer" : "default";

    tiles.forEach((mesh, index) => {
      const ring = mesh.parent?.parent as THREE.Object3D | undefined;
      if (!ring) return;
      const tileZ = ring.position.z + mesh.position.z;
      const distanceAhead = camera.position.z - tileZ;
      materials[index].opacity = sstep(0.5, 2.5, distanceAhead);
      const baseScale = Number(mesh.userData.baseScale) || 1;
      const targetScale = baseScale * (mesh === hovered ? 1.1 : 1);
      mesh.scale.setScalar(mesh.scale.x + (targetScale - mesh.scale.x) * 0.14);
    });

    renderer.render(scene, camera);
    animationFrame = window.requestAnimationFrame(renderFrame);
  };

  const startRendering = () => {
    if (!visible) visible = true;
    if (!animationFrame) animationFrame = window.requestAnimationFrame(renderFrame);
  };
  const stopRendering = () => {
    visible = false;
    if (animationFrame) window.cancelAnimationFrame(animationFrame);
    animationFrame = 0;
  };

  const intersectionObserver = new IntersectionObserver(
    ([entry]) => entry.isIntersecting ? startRendering() : stopRendering(),
    { threshold: 0.01 },
  );
  intersectionObserver.observe(element);

  return () => {
    stopRendering();
    intersectionObserver.disconnect();
    resizeObserver.disconnect();
    window.removeEventListener("scroll", updateScrollProgress);
    window.removeEventListener("resize", updateScrollProgress);
    element.removeEventListener("pointerdown", onPointerDown);
    element.removeEventListener("pointermove", onPointerMove);
    element.removeEventListener("pointerup", onPointerUp);
    element.removeEventListener("pointercancel", onPointerCancel);
    element.removeEventListener("pointerleave", onPointerLeave);
    geometry.dispose();
    materials.forEach((material) => material.dispose());
    textures.forEach((texture) => texture.dispose());
    renderer.dispose();
    renderer.domElement.remove();
  };
}

export default function Tunnel() {
  const host = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const element = host.current;
    if (!element) return;

    let cleanup = () => {};
    let disposed = false;

    const initialize = async () => {
      const styles = getComputedStyle(document.documentElement);
      const serif = styles.getPropertyValue("--font-serif").trim() || "serif";
      const sans = styles.getPropertyValue("--font-sans").trim() || "sans-serif";
      await Promise.all([
        document.fonts.load(`600 40px ${serif}`),
        document.fonts.load(`500 20px ${sans}`),
      ]);
      if (!disposed) {
        cleanup = init(element, (slug) => router.push(`/projects/${slug}`), serif, sans);
      }
    };

    void initialize().catch(() => {
      if (!disposed) element.classList.add("tunnel-unavailable");
    });
    return () => {
      disposed = true;
      cleanup();
    };
  }, [router]);

  return <div ref={host} className="tunnel" aria-hidden="true" />;
}
