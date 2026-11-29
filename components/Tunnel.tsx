"use client";

import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
} from "react";
import { useRouter } from "next/navigation";
import * as THREE from "three";
import { projects, type Project } from "@/data/projects";

const RINGS = 18;
const PER_RING = 8;
const RADIUS = 5.2;
const SPACING = 3.4;
const TOTAL_DEPTH = RINGS * SPACING;
const JOURNEY_DISTANCE = TOTAL_DEPTH * 0.72;
const TILE_W = 3.45;
const TILE_H = 2.12;
const PAPER = "#f7f6f2";

export interface TunnelHandle {
  setProgress: (progress: number) => void;
}

type TunnelScene = {
  setProgress: (progress: number) => void;
  destroy: () => void;
};

const rand = (n: number) => {
  const x = Math.sin(n * 127.1) * 43758.5453;
  return x - Math.floor(x);
};

const smoothstep = (a: number, b: number, value: number) => {
  const t = Math.min(1, Math.max(0, (value - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

function drawWrappedText(
  context: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
) {
  const words = text.split(" ");
  let line = "";
  let lineIndex = 0;

  for (const word of words) {
    const testLine = line ? `${line} ${word}` : word;
    if (context.measureText(testLine).width > maxWidth && line) {
      context.fillText(line, x, y + lineIndex * lineHeight, maxWidth);
      line = word;
      lineIndex += 1;
    } else {
      line = testLine;
    }
  }

  if (line) context.fillText(line, x, y + lineIndex * lineHeight, maxWidth);
}

function makeTexture(project: Project, serif: string, sans: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 640;
  const context = canvas.getContext("2d");

  if (!context) return new THREE.CanvasTexture(canvas);

  context.fillStyle = project.color;
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = project.ink;
  context.globalAlpha = 0.68;
  context.font = `500 26px ${sans}`;
  context.fillText(project.category.toUpperCase(), 56, 82, 900);

  context.globalAlpha = 1;
  context.font = `600 ${project.title.length > 18 ? 78 : 104}px ${serif}`;
  drawWrappedText(context, project.title, 56, 284, 910, 108);

  context.globalAlpha = 0.3;
  context.fillRect(56, 420, 912, 2);
  context.globalAlpha = 0.74;
  context.font = `500 26px ${sans}`;
  context.fillText(project.stack.join("  /  "), 56, 484, 910);
  context.globalAlpha = 0.55;
  context.font = `500 18px ${sans}`;
  context.fillText("ADITYA K  ·  SELECTED WORK", 56, 584);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 6;
  return texture;
}

function createStarField(distance: number) {
  const count = 520;
  const positions = new Float32Array(count * 3);

  for (let i = 0; i < count; i += 1) {
    const angle = rand(i + 20) * Math.PI * 2;
    const radius = 3.1 + rand(i + 100) * 8.5;
    positions[i * 3] = Math.cos(angle) * radius;
    positions[i * 3 + 1] = Math.sin(angle) * radius;
    positions[i * 3 + 2] = -rand(i + 200) * distance;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const material = new THREE.PointsMaterial({
    color: "#9aabc0",
    size: 0.035,
    transparent: true,
    opacity: 0.45,
    sizeAttenuation: true,
    depthWrite: false,
  });

  return new THREE.Points(geometry, material);
}

function init(
  element: HTMLElement,
  openProject: (slug: string) => void,
  serif: string,
  sans: string,
): TunnelScene {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let renderer: THREE.WebGLRenderer;

  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: "high-performance",
    });
  } catch {
    element.dataset.webgl = "unavailable";
    return { setProgress: () => undefined, destroy: () => undefined };
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.65));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(PAPER, 1);
  element.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const background = new THREE.Color(PAPER);
  scene.background = background;
  scene.fog = new THREE.Fog(background, 9, 48);

  const camera = new THREE.PerspectiveCamera(68, 1, 0.1, 120);
  camera.position.set(0, 0, 0);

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

    for (let cardIndex = 0; cardIndex < PER_RING; cardIndex += 1) {
      const seed = ringIndex * PER_RING + cardIndex;
      const project = projects[seed % projects.length];
      const pivot = new THREE.Group();
      pivot.rotation.z = (cardIndex / PER_RING) * Math.PI * 2 + (rand(seed) - 0.5) * 0.3;

      const material = new THREE.MeshBasicMaterial({
        map: textures[seed % textures.length],
        transparent: true,
        opacity: 0.82,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      materials.push(material);

      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(
        0,
        -(RADIUS + (rand(seed + 9) - 0.5) * 1.4),
        (rand(seed + 3) - 0.5) * 1.4,
      );
      mesh.rotation.x = -Math.PI / 2;
      mesh.rotation.y = (rand(seed + 5) - 0.5) * 0.35;
      mesh.rotation.z = (rand(seed + 11) - 0.5) * 0.6;
      const baseScale = 0.8 + rand(seed + 7) * 0.55;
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

  const stars = createStarField(JOURNEY_DISTANCE + 16);
  scene.add(stars);

  // A soft portal sits near the end of the scroll journey. It is visual only;
  // the real handoff is handled by the page's ScrollTrigger pin ending.
  const portalMaterial = new THREE.MeshBasicMaterial({
    color: "#a899d6",
    transparent: true,
    opacity: 0.42,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const portal = new THREE.Mesh(new THREE.TorusGeometry(3.05, 0.075, 12, 84), portalMaterial);
  portal.position.set(0, 0, -JOURNEY_DISTANCE - 5.5);
  scene.add(portal);

  const portalInnerMaterial = new THREE.MeshBasicMaterial({
    color: "#ffffff",
    transparent: true,
    opacity: 0.08,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const portalInner = new THREE.Mesh(new THREE.CircleGeometry(2.97, 64), portalInnerMaterial);
  portalInner.position.set(0, 0, -JOURNEY_DISTANCE - 5.6);
  scene.add(portalInner);

  let targetProgress = 0;
  let visible = true;
  let animationFrame = 0;
  let pointerInside = false;
  let pointerDown = false;
  let pointerMoved = 0;
  let pointerStartX = 0;
  let pointerStartY = 0;
  let hovered: THREE.Object3D | null = null;

  const pointer = new THREE.Vector2();
  const parallax = new THREE.Vector2();
  const raycaster = new THREE.Raycaster();
  const clock = new THREE.Clock();

  const setProgress = (progress: number) => {
    targetProgress = THREE.MathUtils.clamp(progress, 0, 1);
  };

  const onPointerDown = (event: PointerEvent) => {
    if (event.pointerType === "touch") return;
    pointerDown = true;
    pointerMoved = 0;
    pointerStartX = event.clientX;
    pointerStartY = event.clientY;
  };

  const onPointerMove = (event: PointerEvent) => {
    const bounds = element.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;

    pointer.set(
      ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
      -((event.clientY - bounds.top) / bounds.height) * 2 + 1,
    );
    pointerInside = true;

    if (pointerDown) {
      pointerMoved = Math.max(
        pointerMoved,
        Math.hypot(event.clientX - pointerStartX, event.clientY - pointerStartY),
      );
    }
  };

  const onPointerUp = () => {
    if (pointerDown && pointerMoved < 7 && hovered) {
      const slug = hovered.userData.slug as string | undefined;
      if (slug) openProject(slug);
    }
    pointerDown = false;
  };

  const onPointerLeave = () => {
    pointerInside = false;
    pointerDown = false;
    hovered = null;
  };

  const resize = () => {
    const width = element.clientWidth;
    const height = element.clientHeight;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.fov = width < 700 ? 76 : 68;
    camera.updateProjectionMatrix();
  };

  element.addEventListener("pointerdown", onPointerDown);
  element.addEventListener("pointermove", onPointerMove);
  element.addEventListener("pointerup", onPointerUp);
  element.addEventListener("pointerleave", onPointerLeave);

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(element);
  resize();

  const visibilityObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && !animationFrame) animationFrame = requestAnimationFrame(tick);
    if (!visible && animationFrame) {
      cancelAnimationFrame(animationFrame);
      animationFrame = 0;
    }
  });
  visibilityObserver.observe(element);

  let elapsed = 0;
  function tick() {
    if (!visible) {
      animationFrame = 0;
      return;
    }

    const delta = Math.min(clock.getDelta(), 0.05);
    elapsed += delta;
    const progressEase = reducedMotion ? 1 : 0.12;
    const progress = THREE.MathUtils.lerp(
      camera.userData.progress ?? 0,
      targetProgress,
      progressEase,
    );
    camera.userData.progress = progress;

    camera.position.z = -progress * JOURNEY_DISTANCE;
    tunnel.rotation.z = progress * 0.5;
    tunnel.rotation.y = Math.sin(progress * Math.PI) * 0.025;

    parallax.lerp(pointer, reducedMotion ? 1 : 0.045);
    camera.rotation.y = -parallax.x * 0.085;
    camera.rotation.x = parallax.y * 0.055;

    hovered = null;
    if (pointerInside) {
      raycaster.setFromCamera(pointer, camera);
      hovered = raycaster.intersectObjects(tiles, false)[0]?.object ?? null;
    }
    element.style.cursor = hovered ? "pointer" : "default";

    tiles.forEach((mesh, index) => {
      const ring = rings[Math.floor(index / PER_RING)];
      const worldZ = ring.position.z + mesh.position.z;
      const depth = Math.abs(camera.position.z - worldZ);
      const visibility = 1 - smoothstep(5, 27, depth);
      materials[index].opacity = 0.12 + visibility * 0.82;

      const focusScale = 0.82 + (1 - smoothstep(0, 9, depth)) * 0.2;
      const hoverScale = mesh === hovered ? 1.1 : 1;
      const goalScale = mesh.userData.baseScale * focusScale * hoverScale;
      const currentScale = mesh.scale.x;
      mesh.scale.setScalar(THREE.MathUtils.lerp(currentScale, goalScale, 0.14));
    });

    const portalReveal = smoothstep(0.62, 0.98, progress);
    portalMaterial.opacity = 0.12 + portalReveal * 0.42;
    portalInnerMaterial.opacity = 0.025 + portalReveal * 0.12;
    portal.rotation.z = Math.sin(elapsed * 0.16) * 0.035;

    stars.rotation.z = progress * -0.12;
    (stars.material as THREE.PointsMaterial).opacity = 0.18 + progress * 0.22;

    renderer.render(scene, camera);
    animationFrame = requestAnimationFrame(tick);
  }

  animationFrame = requestAnimationFrame(tick);

  const destroy = () => {
    cancelAnimationFrame(animationFrame);
    resizeObserver.disconnect();
    visibilityObserver.disconnect();
    element.removeEventListener("pointerdown", onPointerDown);
    element.removeEventListener("pointermove", onPointerMove);
    element.removeEventListener("pointerup", onPointerUp);
    element.removeEventListener("pointerleave", onPointerLeave);

    geometry.dispose();
    materials.forEach((material) => material.dispose());
    textures.forEach((texture) => texture.dispose());
    stars.geometry.dispose();
    (stars.material as THREE.Material).dispose();
    portal.geometry.dispose();
    portalMaterial.dispose();
    portalInner.geometry.dispose();
    portalInnerMaterial.dispose();
    renderer.dispose();
    scene.clear();
    renderer.domElement.remove();
  };

  return { setProgress, destroy };
}

const Tunnel = forwardRef<TunnelHandle>(function Tunnel(_props, forwardedRef) {
  const host = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const sceneRef = useRef<TunnelScene | null>(null);
  const latestProgress = useRef(0);

  useImperativeHandle(
    forwardedRef,
    () => ({
      setProgress: (progress: number) => {
        latestProgress.current = progress;
        sceneRef.current?.setProgress(progress);
      },
    }),
    [],
  );

  useEffect(() => {
    const element = host.current;
    if (!element) return;

    let disposed = false;
    const css = getComputedStyle(document.documentElement);
    const serif = css.getPropertyValue("--font-serif").trim() || "serif";
    const sans = css.getPropertyValue("--font-sans").trim() || "sans-serif";

    Promise.all([
      document.fonts.load(`600 40px ${serif}`),
      document.fonts.load(`500 20px ${sans}`),
    ]).then(() => {
      if (disposed) return;
      sceneRef.current = init(
        element,
        (slug) => router.push(`/projects/${slug}`),
        serif,
        sans,
      );
      sceneRef.current.setProgress(latestProgress.current);
    });

    return () => {
      disposed = true;
      sceneRef.current?.destroy();
      sceneRef.current = null;
    };
  }, [router]);

  return <div ref={host} className="tunnel" aria-hidden="true" />;
});

export default Tunnel;
