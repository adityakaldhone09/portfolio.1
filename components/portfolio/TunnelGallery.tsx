"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { projects } from "@/config/portfolio";
import { isWebGLAvailable } from "@/lib/webgl";

const RING_COUNT = 8;
const PANELS_PER_RING = 8;
const RING_SPACING = 2.8;
const TUNNEL_DEPTH = RING_COUNT * RING_SPACING;
const TUNNEL_RADIUS = 5.4;

function createProjectTexture(
  project: (typeof projects)[number],
  index: number,
) {
  const canvas = document.createElement("canvas");
  canvas.width = 800;
  canvas.height = 500;

  const context = canvas.getContext("2d");
  if (!context) {
    throw new Error("Unable to create the project gallery canvas texture.");
  }

  const grounds = ["#e8e4df", "#202625", "#dedbe8", "#d9e1dc"];
  const inks = ["#292723", "#f0eee8", "#302b38", "#23312b"];
  context.fillStyle = grounds[index % grounds.length];
  context.fillRect(0, 0, canvas.width, canvas.height);

  context.fillStyle = inks[index % inks.length];
  context.textBaseline = "top";
  context.font = "500 18px Arial, sans-serif";
  context.fillText(project.category.toUpperCase(), 48, 48);

  context.fillRect(48, 92, 704, 1);
  context.font = "600 48px Georgia, serif";
  context.fillText(project.title, 48, 142, 704);

  context.globalAlpha = 0.72;
  context.font = "400 20px Arial, sans-serif";
  context.fillText(project.tags.slice(0, 3).join("  /  "), 48, 224, 704);
  context.globalAlpha = 1;

  context.fillRect(48, 414, 52, 2);
  context.font = "400 15px Arial, sans-serif";
  context.fillText("SELECTED WORK", 48, 440);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function TunnelScene({ progress }: { progress: { current: number } }) {
  const tunnel = useRef<THREE.Group | null>(null);
  const { geometry, materials } = useMemo(() => {
    const tileGeometry = new THREE.PlaneGeometry(3.35, 2.1);
    const textures = projects.map(createProjectTexture);
    const tileMaterials = textures.map(
      (map) =>
        new THREE.MeshBasicMaterial({
          map,
          side: THREE.DoubleSide,
          toneMapped: false,
        }),
    );

    return { geometry: tileGeometry, materials: tileMaterials };
  }, []);

  useEffect(() => {
    return () => {
      geometry.dispose();
      materials.forEach((material) => material.dispose());
      materials.forEach((material) => material.map?.dispose());
    };
  }, [geometry, materials]);

  const rings = useMemo(() => {
    return Array.from({ length: RING_COUNT }, (_, ringIndex) => {
      const ring = new THREE.Group();
      ring.position.z = -ringIndex * RING_SPACING;

      for (let panelIndex = 0; panelIndex < PANELS_PER_RING; panelIndex += 1) {
        const pivot = new THREE.Group();
        pivot.rotation.z =
          ((panelIndex + (ringIndex % 2) * 0.5) / PANELS_PER_RING) *
          Math.PI *
          2;

        const projectIndex =
          (ringIndex + panelIndex) % projects.length;
        const panel = new THREE.Mesh(geometry, materials[projectIndex]);
        panel.position.set(0, -TUNNEL_RADIUS, 0);
        panel.rotation.x = -Math.PI / 2;
        pivot.add(panel);
        ring.add(pivot);
      }

      return ring;
    });
  }, [geometry, materials]);

  useFrame(({ camera }, delta) => {
    const targetZ = 4 - progress.current * (TUNNEL_DEPTH - 7);
    camera.position.z += (targetZ - camera.position.z) * Math.min(delta * 4, 1);
    camera.rotation.z +=
      (Math.sin(progress.current * Math.PI) * 0.025 - camera.rotation.z) *
      Math.min(delta * 3, 1);

    if (tunnel.current) {
      tunnel.current.rotation.z +=
        (progress.current * 0.16 - tunnel.current.rotation.z) *
        Math.min(delta * 2, 1);
    }
  });

  return (
    <group ref={tunnel}>
      {rings.map((ring, index) => (
        <primitive key={index} object={ring} />
      ))}
    </group>
  );
}

function StaticGallery() {
  return (
    <div className="gallery-static">
      {projects.slice(0, 4).map((project, index) => (
        <div
          key={project.id}
          className={`gallery-static-panel panel-${index + 1}`}
        >
          <span>{project.category}</span>
          <strong>{project.title}</strong>
        </div>
      ))}
    </div>
  );
}

interface TunnelGalleryProps {
  scrollTarget: { current: HTMLElement | null };
}

export default function TunnelGallery({ scrollTarget }: TunnelGalleryProps) {
  const progress = useRef(0);
  const [webglEnabled, setWebglEnabled] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const updateMotion = () => {
      setWebglEnabled(!reducedMotion.matches && isWebGLAvailable());
    };

    updateMotion();
    reducedMotion.addEventListener("change", updateMotion);
    return () => reducedMotion.removeEventListener("change", updateMotion);
  }, []);

  useEffect(() => {
    const updateProgress = () => {
      const element = scrollTarget.current;
      if (!element) return;

      const scrollDistance = element.offsetHeight - window.innerHeight;
      progress.current =
        scrollDistance > 0
          ? THREE.MathUtils.clamp(-element.getBoundingClientRect().top / scrollDistance, 0, 1)
          : 0;
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [scrollTarget]);

  return (
    <div className="tunnel-gallery" aria-hidden="true">
      <div className="tunnel-scene">
        {webglEnabled ? (
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 0, 4], fov: 66, near: 0.1, far: 60 }}
            fallback={<StaticGallery />}
            onCreated={({ scene }) => {
              scene.background = new THREE.Color("#f7f6f2");
              scene.fog = new THREE.Fog("#f7f6f2", 7, 28);
            }}
          >
            <TunnelScene progress={progress} />
          </Canvas>
        ) : (
          <StaticGallery />
        )}
      </div>
    </div>
  );
}
