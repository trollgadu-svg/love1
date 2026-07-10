"use client";

import { useRef, useEffect } from "react";
import { useThree, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { type AnimationSnapshot } from "./GiftTypes";
import { CAMERA, lerpFactor } from "./GiftConstants";

/**
 * GiftCamera — camera ONLY.
 *
 * Reads camera target from the animator's AnimationSnapshot each frame.
 * Interpolates smoothly. Never owns animation. Never computes timelines.
 * Automatically frames model using boundingSphereRadius.
 */

interface GiftCameraProps {
  snapshotRef: React.MutableRefObject<AnimationSnapshot>;
  /** Bounding sphere radius from model bounds */
  boundingSphereRadius: number;
}

export default function GiftCamera({ snapshotRef, boundingSphereRadius }: GiftCameraProps) {
  const { camera, size } = useThree();
  const isInitialized = useRef(false);
  const currentPos = useRef(new THREE.Vector3());
  const currentTarget = useRef(new THREE.Vector3());
  const currentFov = useRef(22);

  // Initialize camera with luxury product framing based on viewport
  useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    const w = size.width;

    // Responsive FOV
    const fovDeg = w < 480 ? 28 : w < 768 ? 26 : w < 1024 ? 25 : 24;
    const fovRad = THREE.MathUtils.degToRad(fovDeg);

    // Compute camera distance from bounding sphere — no aspect ratio multiplication
    const viewportPercent = w < 480 ? 0.32 : w < 768 ? 0.30 : w < 1024 ? 0.28 : 0.26;
    const camDistance =
      (boundingSphereRadius * CAMERA.SAFETY_MARGIN) /
      (viewportPercent * Math.tan(fovRad / 2));

    // Premium three-quarter product view angles
    const horizontalAngle = THREE.MathUtils.degToRad(CAMERA.DESKTOP_HORIZONTAL_ANGLE);
    const verticalAngle = THREE.MathUtils.degToRad(CAMERA.DESKTOP_VERTICAL_ANGLE);
    const verticalOffset = -boundingSphereRadius * CAMERA.VERTICAL_OFFSET_FACTOR;

    const pos = new THREE.Vector3(
      Math.sin(horizontalAngle) * camDistance * Math.cos(verticalAngle),
      camDistance * Math.sin(verticalAngle) + verticalOffset,
      Math.cos(horizontalAngle) * camDistance * Math.cos(verticalAngle),
    );

    cam.position.copy(pos);
    cam.lookAt(0, 0, 0);
    cam.fov = fovDeg;
    cam.near = CAMERA.NEAR;
    cam.far = camDistance * CAMERA.FAR_MULTIPLIER;
    cam.updateProjectionMatrix();

    currentPos.current.copy(pos);
    currentTarget.current.set(0, 0, 0);
    currentFov.current = fovDeg;
    isInitialized.current = true;
  }, [camera, size.width, size.height, boundingSphereRadius]);

  useFrame((_state, delta) => {
    if (!isInitialized.current) return;
    const snap = snapshotRef.current;
    if (!snap?.camera) return;

    const cam = camera as THREE.PerspectiveCamera;
    const targetPos = snap.camera.position;
    const targetLookAt = snap.camera.lookAt;
    const targetFov = snap.camera.fov;

    // Frame-rate-independent smooth interpolation
    const lf = lerpFactor(CAMERA.LERP_SPEED, delta);

    currentPos.current.lerp(
      new THREE.Vector3(targetPos[0], targetPos[1], targetPos[2]),
      lf,
    );
    currentTarget.current.lerp(
      new THREE.Vector3(targetLookAt[0], targetLookAt[1], targetLookAt[2]),
      lf,
    );
    currentFov.current += (targetFov - currentFov.current) * lf;

    cam.position.copy(currentPos.current);
    cam.lookAt(currentTarget.current);
    cam.fov = currentFov.current;
    cam.updateProjectionMatrix();
  });

  return null;
}