"use client";

import { Canvas } from "@react-three/fiber";
import { AdaptiveDpr } from "@react-three/drei";
import StarField from "./StarField";
import Tunnel from "./Tunnel";
import PortalEffect from "./PortalEffect";
import CameraController from "./CameraController";
import * as THREE from "three";

interface SceneState {
  speed: number;
  streakFactor: number;
  tunnelOpacity: number;
  portalOpacity: number;
  portalScale: number;
  cameraZ: number;
  fovTarget: number;
  stage: number;
  particleCount: number;
}

interface HyperspaceSceneProps {
  state: SceneState;
}

export default function HyperspaceScene({ state }: HyperspaceSceneProps) {
  return (
    <Canvas
      className="hyperspace-canvas"
      camera={{ fov: 75, near: 0.1, far: 1000, position: [0, 0, 10] }}
      gl={{
        antialias: false,
        alpha: false,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.2,
      }}
      dpr={[0.75, 1.5]}
    >
      {/* Adaptive resolution — reduces DPR on slow frames */}
      <AdaptiveDpr pixelated />

      {/* Background colour */}
      <color attach="background" args={["#030509"]} />

      {/* Very subtle ambient to prevent pure-black dead zones */}
      <ambientLight intensity={0.02} />

      {/* Camera animation driven by parent state */}
      <CameraController
        speed={state.speed}
        stage={state.stage}
        cameraZ={state.cameraZ}
        fovTarget={state.fovTarget}
      />

      {/* Background star field */}
      <StarField
        count={state.particleCount}
        radius={180}
        speed={state.speed * 1.8}
        streakFactor={state.streakFactor}
      />

      {/* Tunnel rings and streaks */}
      <Tunnel speed={state.speed} opacity={state.tunnelOpacity} />

      {/* Portal at the end of the tunnel */}
      <PortalEffect opacity={state.portalOpacity} scale={state.portalScale} />
    </Canvas>
  );
}
