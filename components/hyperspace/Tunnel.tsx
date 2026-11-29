"use client";

import { useRef, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface TunnelProps {
  speed: number;
  opacity: number;
}

export default function Tunnel({ speed, opacity }: TunnelProps) {
  const ringsRef = useRef<THREE.Points>(null!);
  const streaksRef = useRef<THREE.Points>(null!);

  // Tunnel ring particles — cylindrical arrangement that simulates the tube
  const ringGeometry = useMemo(() => {
    const count = 2000;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);

    const ringCount = 60;
    const perRing = Math.floor(count / ringCount);

    let idx = 0;
    for (let r = 0; r < ringCount; r++) {
      const z = -300 + (r / ringCount) * 350;
      const radiusVariance = 12 + Math.sin(r * 0.3) * 4;
      const brightness = 0.3 + (r / ringCount) * 0.7;

      for (let p = 0; p < perRing; p++) {
        const theta = (p / perRing) * Math.PI * 2 + r * 0.1;
        const jitter = (Math.random() - 0.5) * 2;
        positions[idx * 3] = Math.cos(theta) * (radiusVariance + jitter);
        positions[idx * 3 + 1] = Math.sin(theta) * (radiusVariance + jitter);
        positions[idx * 3 + 2] = z + (Math.random() - 0.5) * 3;

        // Colors cycle between blue and cyan
        const t = (r + p * 0.01) % 1;
        const c = new THREE.Color().lerpColors(
          new THREE.Color("#0ea5e9"),
          new THREE.Color("#22d3ee"),
          t
        );
        colors[idx * 3] = c.r * brightness;
        colors[idx * 3 + 1] = c.g * brightness;
        colors[idx * 3 + 2] = c.b * brightness;

        sizes[idx] = 0.5 + Math.random() * 1.0;
        idx++;
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    geo.setAttribute("size", new THREE.BufferAttribute(sizes, 1));
    return geo;
  }, []);

  // Light streaks — fast-moving radial lines from center
  const streakGeometry = useMemo(() => {
    const count = 300;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const r = 2 + Math.random() * 10;
      const z = -200 + Math.random() * 240;

      positions[i * 3] = Math.cos(theta) * r;
      positions[i * 3 + 1] = Math.sin(theta) * r;
      positions[i * 3 + 2] = z;

      const c = new THREE.Color().lerpColors(
        new THREE.Color("#0ea5e9"),
        new THREE.Color("#ffffff"),
        Math.random()
      );
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;

      sizes[i] = 1.5 + Math.random() * 3.0;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    geo.setAttribute("size", new THREE.BufferAttribute(sizes, 1));
    return geo;
  }, []);

  const ringMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uOpacity: { value: 0 },
          uSpeed: { value: 0 },
          uTime: { value: 0 },
        },
        vertexShader: `
          attribute float size;
          attribute vec3 color;
          varying vec3 vColor;
          varying float vFade;
          uniform float uOpacity;
          uniform float uSpeed;
          uniform float uTime;

          void main() {
            vColor = color;
            vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
            float depth = abs(mvPosition.z);

            // Stretch along z with speed
            float stretch = 1.0 + uSpeed * 6.0;
            gl_PointSize = size * stretch * (200.0 / depth);
            gl_PointSize = clamp(gl_PointSize, 1.0, 40.0);
            gl_Position = projectionMatrix * mvPosition;

            vFade = clamp(1.0 - depth * 0.004, 0.0, 1.0) * uOpacity;
          }
        `,
        fragmentShader: `
          varying vec3 vColor;
          varying float vFade;
          uniform float uSpeed;

          void main() {
            vec2 uv = gl_PointCoord - 0.5;
            float len = length(uv);
            if (len > 0.5) discard;

            // At low speed: round dot. At high speed: elongated streak
            float streakMask = 1.0 - smoothstep(0.0, 0.5, abs(uv.x) + abs(uv.y) * 0.3);
            float dotMask = 1.0 - len * 2.0;
            float mask = mix(dotMask, streakMask, uSpeed * 0.8);
            mask = max(mask, 0.0);

            gl_FragColor = vec4(vColor * 1.5, mask * vFade);
          }
        `,
        transparent: true,
        vertexColors: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    []
  );

  const streakMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uOpacity: { value: 0 },
          uSpeed: { value: 0 },
        },
        vertexShader: `
          attribute float size;
          attribute vec3 color;
          varying vec3 vColor;
          varying float vFade;
          uniform float uOpacity;
          uniform float uSpeed;

          void main() {
            vColor = color;
            vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
            float depth = abs(mvPosition.z);

            float sz = size * (1.0 + uSpeed * 12.0);
            gl_PointSize = sz * (250.0 / depth);
            gl_PointSize = clamp(gl_PointSize, 2.0, 80.0);
            gl_Position = projectionMatrix * mvPosition;
            vFade = clamp(1.0 - depth * 0.005, 0.0, 1.0) * uOpacity * uSpeed;
          }
        `,
        fragmentShader: `
          varying vec3 vColor;
          varying float vFade;

          void main() {
            vec2 uv = gl_PointCoord - 0.5;
            float d = length(uv);
            if (d > 0.5) discard;

            // Bright core, soft outer glow
            float core = 1.0 - smoothstep(0.0, 0.1, d);
            float glow = 1.0 - smoothstep(0.1, 0.5, d);
            float mask = core * 2.0 + glow;

            gl_FragColor = vec4(vColor, mask * vFade * 0.6);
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
    ringMaterial.uniforms.uOpacity.value = opacity;
    ringMaterial.uniforms.uSpeed.value = speed;
    ringMaterial.uniforms.uTime.value = clock.elapsedTime;
    streakMaterial.uniforms.uOpacity.value = opacity;
    streakMaterial.uniforms.uSpeed.value = speed;

    // Scroll ring particles forward
    const ringPos = ringGeometry.attributes.position as THREE.BufferAttribute;
    const ringArr = ringPos.array as Float32Array;
    const moveSpeed = speed * 2.0;

    for (let i = 0; i < ringArr.length / 3; i++) {
      ringArr[i * 3 + 2] += moveSpeed;
      if (ringArr[i * 3 + 2] > 30) {
        ringArr[i * 3 + 2] -= 350;
      }
    }
    ringPos.needsUpdate = true;

    // Scroll streak particles faster
    const streakPos = streakGeometry.attributes.position as THREE.BufferAttribute;
    const streakArr = streakPos.array as Float32Array;
    for (let i = 0; i < streakArr.length / 3; i++) {
      streakArr[i * 3 + 2] += moveSpeed * 1.5;
      if (streakArr[i * 3 + 2] > 30) {
        streakArr[i * 3 + 2] -= 250;
      }
    }
    streakPos.needsUpdate = true;

    // Slowly rotate the tunnel rings
    if (ringsRef.current) {
      ringsRef.current.rotation.z += 0.0005 + speed * 0.001;
    }
  });

  // Dispose GPU resources on unmount
  useEffect(() => {
    return () => {
      ringGeometry.dispose();
      streakGeometry.dispose();
      ringMaterial.dispose();
      streakMaterial.dispose();
    };
  }, [ringGeometry, streakGeometry, ringMaterial, streakMaterial]);

  return (
    <group>
      <points ref={ringsRef} geometry={ringGeometry} material={ringMaterial} />
      <points ref={streaksRef} geometry={streakGeometry} material={streakMaterial} />
    </group>
  );
}
