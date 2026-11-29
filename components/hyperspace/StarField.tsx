"use client";

import { useRef, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface StarFieldProps {
  count?: number;
  radius?: number;
  speed: number;        // 0 = stationary, 1 = max hyperspace
  streakFactor: number; // how much stars stretch (0–1)
}

export default function StarField({
  count = 6000,
  radius = 180,
  speed,
  streakFactor,
}: StarFieldProps) {
  const pointsRef = useRef<THREE.Points>(null!);

  // Build star geometry once
  const { positions, colors, sizes } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const sz = new Float32Array(count);

    const colorOptions = [
      new THREE.Color("#ffffff"),
      new THREE.Color("#93c5fd"),   // light blue
      new THREE.Color("#67e8f9"),   // cyan
      new THREE.Color("#a5b4fc"),   // soft violet
      new THREE.Color("#e0f2fe"),   // near-white blue
    ];

    for (let i = 0; i < count; i++) {
      // Cylindrical distribution with strong clustering toward tunnel axis
      const theta = Math.random() * Math.PI * 2;
      const r = Math.random() * radius * (0.3 + Math.pow(Math.random(), 2) * 0.7);
      const z = (Math.random() - 0.5) * 400;

      pos[i * 3] = Math.cos(theta) * r;
      pos[i * 3 + 1] = Math.sin(theta) * r;
      pos[i * 3 + 2] = z;

      // Color
      const c = colorOptions[Math.floor(Math.random() * colorOptions.length)];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;

      // Size — small stars in front, slightly bigger in back
      sz[i] = 0.3 + Math.random() * 1.2;
    }
    return { positions: pos, colors: col, sizes: sz };
  }, [count, radius]);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    geo.setAttribute("size", new THREE.BufferAttribute(sizes, 1));
    return geo;
  }, [positions, colors, sizes]);

  // Custom shader material for round, glowing stars
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uStreakFactor: { value: 0 },
          uSpeed: { value: 0 },
          uTime: { value: 0 },
        },
        vertexShader: `
          attribute float size;
          attribute vec3 color;
          varying vec3 vColor;
          varying float vAlpha;
          uniform float uStreakFactor;
          uniform float uSpeed;

          void main() {
            vColor = color;
            vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
            float depth = abs(mvPosition.z);

            // Size grows with speed (streak effect via point size)
            float speedSize = 1.0 + uStreakFactor * 4.0;
            gl_PointSize = size * speedSize * (300.0 / depth);
            gl_PointSize = clamp(gl_PointSize, 0.5, 20.0);

            gl_Position = projectionMatrix * mvPosition;

            // Alpha based on depth and speed
            vAlpha = clamp(1.0 - depth * 0.003, 0.2, 1.0);
            vAlpha *= (0.5 + uSpeed * 0.5);
          }
        `,
        fragmentShader: `
          varying vec3 vColor;
          varying float vAlpha;

          void main() {
            // Soft circular point
            vec2 uv = gl_PointCoord - 0.5;
            float d = length(uv);
            if (d > 0.5) discard;

            float glow = 1.0 - d * 2.0;
            glow = pow(glow, 1.5);

            gl_FragColor = vec4(vColor, glow * vAlpha);
          }
        `,
        transparent: true,
        vertexColors: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    []
  );

  useFrame(({ clock }) => {
    if (!pointsRef.current) return;
    material.uniforms.uStreakFactor.value = streakFactor;
    material.uniforms.uSpeed.value = speed;
    material.uniforms.uTime.value = clock.elapsedTime;

    // Move stars toward camera to simulate forward travel
    const posAttr = geometry.attributes.position as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;
    const moveSpeed = speed * 1.5;

    for (let i = 0; i < count; i++) {
      arr[i * 3 + 2] += moveSpeed;
      // Wrap stars when they pass the camera
      if (arr[i * 3 + 2] > 50) {
        arr[i * 3 + 2] -= 400;
      }
    }
    posAttr.needsUpdate = true;
  });

  // Dispose GPU resources on unmount
  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  return <points ref={pointsRef} geometry={geometry} material={material} />;
}
