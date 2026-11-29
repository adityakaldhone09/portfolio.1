"use client";

import { useRef, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface PortalEffectProps {
  opacity: number;  // 0 = invisible, 1 = fully visible
  scale: number;    // grows as camera approaches
}

export default function PortalEffect({ opacity, scale }: PortalEffectProps) {
  const groupRef = useRef<THREE.Group>(null!);

  // Portal ring particles — concentric glowing rings at z = -120 (ahead of camera)
  const ringGeometry = useMemo(() => {
    const count = 1200;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const ring = Math.floor(Math.random() * 5);
      const theta = Math.random() * Math.PI * 2;
      const r = (1 + ring * 0.6) * 5 + (Math.random() - 0.5) * 2;

      positions[i * 3] = Math.cos(theta) * r;
      positions[i * 3 + 1] = Math.sin(theta) * r;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 2;

      const brightness = 0.6 + ring * 0.08;
      const colorMix = ring / 5;
      const c = new THREE.Color().lerpColors(
        new THREE.Color("#22d3ee"),
        new THREE.Color("#ffffff"),
        colorMix
      );
      colors[i * 3] = c.r * brightness;
      colors[i * 3 + 1] = c.g * brightness;
      colors[i * 3 + 2] = c.b * brightness;

      sizes[i] = 1 + Math.random() * 2;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    geo.setAttribute("size", new THREE.BufferAttribute(sizes, 1));
    return geo;
  }, []);

  // Inner glow disc
  const discGeometry = useMemo(() => {
    const geo = new THREE.CircleGeometry(14, 64);
    return geo;
  }, []);

  const ringMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: { uOpacity: { value: 0 }, uTime: { value: 0 } },
        vertexShader: `
          attribute float size;
          attribute vec3 color;
          varying vec3 vColor;
          varying float vFade;
          uniform float uOpacity;
          uniform float uTime;

          void main() {
            vColor = color;
            vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
            float depth = abs(mvPosition.z);
            gl_PointSize = size * (300.0 / depth);
            gl_PointSize = clamp(gl_PointSize, 1.5, 15.0);
            gl_Position = projectionMatrix * mvPosition;
            vFade = uOpacity;
          }
        `,
        fragmentShader: `
          varying vec3 vColor;
          varying float vFade;

          void main() {
            vec2 uv = gl_PointCoord - 0.5;
            float d = length(uv);
            if (d > 0.5) discard;
            float glow = 1.0 - d * 2.0;
            glow = pow(glow, 1.2);
            gl_FragColor = vec4(vColor * 2.0, glow * vFade);
          }
        `,
        transparent: true,
        vertexColors: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    []
  );

  const discMaterial = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: new THREE.Color("#22d3ee"),
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
    []
  );

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    ringMaterial.uniforms.uOpacity.value = opacity;
    ringMaterial.uniforms.uTime.value = clock.elapsedTime;
    discMaterial.opacity = opacity * 0.08;

    // Pulse the portal ring
    const pulse = 1 + Math.sin(clock.elapsedTime * 3) * 0.03;
    groupRef.current.scale.setScalar(scale * pulse);
    groupRef.current.rotation.z += 0.003;
  });

  // Dispose GPU resources on unmount
  useEffect(() => {
    return () => {
      ringGeometry.dispose();
      discGeometry.dispose();
      ringMaterial.dispose();
      discMaterial.dispose();
    };
  }, [ringGeometry, discGeometry, ringMaterial, discMaterial]);

  return (
    <group ref={groupRef} position={[0, 0, -130]}>
      <points geometry={ringGeometry} material={ringMaterial} />
      <mesh geometry={discGeometry} material={discMaterial} />
    </group>
  );
}
