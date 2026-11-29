"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

interface CameraControllerProps {
  speed: number;         // current travel speed 0–1
  stage: number;         // 0–5 animation stage
  cameraZ: number;       // target Z position driven by GSAP
  fovTarget: number;     // target FOV driven by GSAP (creates zoom feel)
}

export default function CameraController({
  speed,
  stage,
  cameraZ,
  fovTarget,
}: CameraControllerProps) {
  const { camera } = useThree();
  const camRef = useRef({ x: 0, y: 0 });

  useFrame(({ clock, pointer }) => {
    // Subtle mouse parallax — small drift tracking the cursor
    const targetX = pointer.x * 0.5 * (1 - speed * 0.5);
    const targetY = pointer.y * 0.3 * (1 - speed * 0.5);
    camRef.current.x += (targetX - camRef.current.x) * 0.03;
    camRef.current.y += (targetY - camRef.current.y) * 0.03;

    // Apply camera position
    camera.position.z = cameraZ;
    camera.position.x = camRef.current.x;
    camera.position.y = camRef.current.y;

    // Smooth FOV transition — cinematic zoom-in effect
    const perspCamera = camera as THREE.PerspectiveCamera;
    if (perspCamera.fov !== undefined) {
      perspCamera.fov += (fovTarget - perspCamera.fov) * 0.05;
      perspCamera.updateProjectionMatrix();
    }

    // Always look forward toward the vanishing point
    camera.lookAt(camRef.current.x * 0.1, camRef.current.y * 0.1, -100);

    // Subtle camera roll at hyperspace speed — adds to the immersion
    if (stage >= 3) {
      camera.rotation.z = Math.sin(clock.elapsedTime * 0.5) * 0.008 * speed;
    }
  });

  return null;
}
