"use client";

import { useRef, useEffect, useCallback } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { GiftState, type AnimationSnapshot, type ModelRefs } from "./GiftTypes";
import {
  MAX_LID_ANGLE,
  DURATIONS,
  CAMERA,
  easeOutCubic,
  easeInOutCubic,
  easeOutQuart,
  clamp,
} from "./GiftConstants";

/**
 * GiftAnimator — single source of truth for all animated values.
 *
 * Owns the timeline, camera targets, ribbon animation, lid animation,
 * particles, and lighting intensity. No other component modifies transforms.
 *
 * Produces an AnimationSnapshot each frame consumed by all subsystems.
 */

interface GiftAnimatorProps {
  /** Current gift state from parent */
  giftState: GiftState;
  /** Callback when state transitions */
  onStateChange?: (newState: GiftState) => void;
  /** Called when entire opening sequence completes */
  onOpeningComplete?: () => void;
  /** Model refs from GiftModel */
  modelRefs: ModelRefs | null;
  /** Bounding sphere radius for camera distance calculations */
  boundingSphereRadius: number;
  /** Whether scene is visible */
  isVisible: boolean;
  /** Ref to receive animation snapshots each frame */
  snapshotRef: React.MutableRefObject<AnimationSnapshot>;
}

export default function GiftAnimator({
  giftState,
  onStateChange,
  onOpeningComplete,
  modelRefs,
  boundingSphereRadius,
  isVisible,
  snapshotRef,
}: GiftAnimatorProps) {
  const masterTimeRef = useRef(0);
  const stateStartTimeRef = useRef(0);
  const prevStateRef = useRef(giftState);
  const animCompleteFired = useRef(false);
  const openingCompleteFired = useRef(false);

  // Reusable vectors to avoid allocations
  const _v = useRef(new THREE.Vector3());

  // Track state changes
  useEffect(() => {
    if (prevStateRef.current !== giftState) {
      prevStateRef.current = giftState;
      stateStartTimeRef.current = masterTimeRef.current;
      animCompleteFired.current = false;
    }
  }, [giftState]);

  const buildSnapshot = useCallback(
    (params: {
      state: GiftState;
      stateProgress: number;
      masterTime: number;
      delta: number;
      camera: { position: [number, number, number]; lookAt: [number, number, number]; fov: number };
      lidAngle: number;
      giftScale: [number, number, number];
      baseOffset: [number, number, number];
      ribbonOffset: [number, number, number];
      ribbonRotOffset: [number, number, number];
      lighting: { interiorIntensity: number; burstIntensity: number; keyLightIntensity: number; fillLightIntensity: number };
      particles: { goldSparkles: boolean; hearts: boolean; dust: boolean; glowEmbers: boolean };
    }): AnimationSnapshot => ({
      state: params.state,
      stateProgress: params.stateProgress,
      masterTime: params.masterTime,
      delta: params.delta,
      camera: params.camera,
      lidAngle: params.lidAngle,
      giftScale: params.giftScale,
      baseOffset: params.baseOffset,
      ribbonOffset: params.ribbonOffset,
      ribbonRotOffset: params.ribbonRotOffset,
      lighting: params.lighting,
      particles: params.particles,
    }),
    [],
  );

  useFrame((_state, delta) => {
    const safeDelta = Math.min(delta, 0.05);

    if (!isVisible) return;

    masterTimeRef.current += safeDelta;
    const t = masterTimeRef.current;
    const stateTime = t - stateStartTimeRef.current;
    const d = boundingSphereRadius;

    const group = modelRefs?.group;
    const base = modelRefs?.base;
    const lidPivot = modelRefs?.lidPivot;
    const ribbon = modelRefs?.ribbon;
    const oRP = modelRefs?.origRibbonPos;
    const oRR = modelRefs?.origRibbonRot;

    // Debug: check if lidPivot is null
    if (modelRefs && !lidPivot) {
      console.log("GiftAnimator: lidPivot is NULL — animation cannot reach model");
    }

    if (!group || !base || !lidPivot || !ribbon || !oRP || !oRR) return;

    // Default values
    let lidAngle = 0;
    const giftScale: [number, number, number] = [1, 1, 1];
    const baseOffset: [number, number, number] = [0, 0, 0];
    const ribbonOffset: [number, number, number] = [0, 0, 0];
    const ribbonRotOffset: [number, number, number] = [0, 0, 0];
    let interiorIntensity = 0;
    let burstIntensity = 0;
    let keyLightIntensity = 1.5;
    let fillLightIntensity = 0.5;
    let goldSparkles = false;
    let hearts = false;
    let dust = false;
    let glowEmbers = false;

    // Camera defaults
    let camPos: [number, number, number] = [0, d * 0.8, d * 8];
    let camLookAt: [number, number, number] = [0, 0, 0];
    let camFov = 30;

    switch (giftState) {
      case GiftState.IDLE: {
        ribbon.position.copy(oRP);
        ribbon.rotation.copy(oRR);
        lidPivot.rotation.set(0, 0, 0);
        base.position.y = 0;
        group.scale.set(1, 1, 1);
        break;
      }

      case GiftState.COUNTDOWN: {
        const breathe = Math.sin(t * 0.5) * 0.008;
        giftScale[0] = 1 + breathe;
        giftScale[1] = 1 + breathe;
        giftScale[2] = 1 + breathe;

        baseOffset[1] = Math.sin(t * 0.7) * 0.003 * d;

        ribbonOffset[0] = Math.sin(t * 1.3 + 0.5) * 0.002 * d;
        ribbonOffset[1] = Math.sin(t * 1.5) * 0.002 * d;
        ribbonRotOffset[2] = Math.sin(t * 1.3) * 0.003;

        lidPivot.rotation.set(0, 0, 0);
        interiorIntensity = 0.05 + Math.sin(t * 0.5) * 0.02;
        dust = true;

        const orbitAngle = t * 0.015;
        const orbitRadius = d * 11;
        camPos = [
          Math.sin(orbitAngle) * orbitRadius,
          0.15 * d + Math.sin(t * 0.1) * 0.005 * d,
          Math.cos(orbitAngle) * orbitRadius,
        ];
        camLookAt = [0, 0.02 * d, 0];
        camFov = 22;
        break;
      }

      case GiftState.HEARTBEAT: {
        const heartbeatPulse = Math.sin(t * 2.5) * 0.5 + 0.5;
        const pulseScale = 1 + heartbeatPulse * 0.002;
        giftScale[0] = pulseScale;
        giftScale[1] = pulseScale;
        giftScale[2] = pulseScale;

        interiorIntensity = 0.3 + heartbeatPulse * 0.4;
        keyLightIntensity = 1.5 + heartbeatPulse * 0.3;
        dust = true;
        goldSparkles = heartbeatPulse > 0.7;

        const pushFactor = clamp(stateTime / 2.0, 0, 1) * 0.05;
        const orbitAngle = t * 0.015;
        const orbitRadius = d * (11 - pushFactor);
        camPos = [
          Math.sin(orbitAngle) * orbitRadius,
          0.15 * d + pushFactor * 0.02 * d,
          Math.cos(orbitAngle) * orbitRadius,
        ];
        camLookAt = [0, 0.02 * d + pushFactor * 0.01 * d, 0];
        camFov = 22 - pushFactor * 1;

        lidPivot.rotation.set(0, 0, 0);

        if (stateTime > DURATIONS.HEARTBEAT && !animCompleteFired.current) {
          animCompleteFired.current = true;
          onStateChange?.(GiftState.RIBBON_RELEASE);
        }
        break;
      }

      case GiftState.RIBBON_RELEASE: {
        const ribbonLoosen = clamp(stateTime / DURATIONS.RIBBON_LOOSEN, 0, 1);
        const ribbonUnwrap = clamp((stateTime - DURATIONS.RIBBON_LOOSEN) / DURATIONS.RIBBON_UNWRAP, 0, 1);
        const ribbonSlide = clamp(
          (stateTime - DURATIONS.RIBBON_LOOSEN - DURATIONS.RIBBON_UNWRAP) / DURATIONS.RIBBON_SLIDE,
          0,
          1,
        );

        if (ribbonLoosen > 0 && ribbonLoosen < 1) {
          const l = easeOutCubic(ribbonLoosen) * 0.08;
          ribbonRotOffset[2] = l * 0.5;
          ribbonRotOffset[0] = -l * 0.3;
          ribbonOffset[1] = -l * 0.04 * d;
        }

        if (ribbonUnwrap > 0 && ribbonUnwrap < 1) {
          const u = easeOutCubic(ribbonUnwrap);
          ribbonRotOffset[2] = u * 0.4;
          ribbonRotOffset[0] = -u * 0.25;
          ribbonOffset[0] = u * 0.2 * d;
          ribbonOffset[1] = -u * 0.12 * d;
        }

        if (ribbonSlide > 0) {
          const s = easeOutCubic(ribbonSlide);
          ribbonOffset[0] = s * 1.5 * d;
          ribbonOffset[1] = -s * 0.8 * d;
          ribbonOffset[2] = s * 0.2 * d;
          ribbonRotOffset[2] = s * 0.8;
          ribbonRotOffset[0] = s * 0.3;
          const ribbonMat = ribbon.material as THREE.MeshStandardMaterial;
          if (ribbonMat) {
            ribbonMat.opacity = 1 - s * 0.95;
            ribbonMat.transparent = true;
          }
        }

        interiorIntensity = 0.5 + clamp(stateTime / 3.0, 0, 1) * 1.5;
        dust = true;
        goldSparkles = ribbonSlide > 0.3;
        lidPivot.rotation.set(0, 0, 0);

        const approach = clamp(stateTime / 3.0, 0, 1) * 0.15;
        const orbitAngle = t * 0.015;
        const orbitRadius = d * (11 - approach * 2);
        camPos = [
          Math.sin(orbitAngle) * orbitRadius,
          0.15 * d + approach * 0.03 * d,
          Math.cos(orbitAngle) * orbitRadius,
        ];
        camLookAt = [0, 0.02 * d + approach * 0.02 * d, 0];
        camFov = 22 - approach * 2;

        if (ribbonSlide >= 1 && !animCompleteFired.current) {
          animCompleteFired.current = true;
          onStateChange?.(GiftState.COMPRESS_REBOUND);
        }
        break;
      }

      case GiftState.COMPRESS_REBOUND: {
        const compress = clamp(stateTime / DURATIONS.COMPRESS, 0, 1);
        const compressS = 1 - easeOutCubic(compress) * 0.02;
        giftScale[0] = compressS;
        giftScale[1] = compressS;
        giftScale[2] = compressS;

        const rebound = clamp((stateTime - DURATIONS.COMPRESS) / DURATIONS.REBOUND, 0, 1);
        if (rebound > 0 && rebound < 1) {
          const reboundS = 1 + easeOutCubic(rebound) * 0.01;
          giftScale[0] = reboundS;
          giftScale[1] = reboundS;
          giftScale[2] = reboundS;
        }

        lidPivot.rotation.set(0, 0, 0);
        dust = true;

        if (stateTime > DURATIONS.COMPRESS + DURATIONS.REBOUND && !animCompleteFired.current) {
          animCompleteFired.current = true;
          onStateChange?.(GiftState.LIGHT_LEAK);
        }
        break;
      }

      case GiftState.LIGHT_LEAK: {
        const leak = clamp(stateTime / DURATIONS.LIGHT_LEAK, 0, 1);
        interiorIntensity = 0.5 + leak * 3.0;
        goldSparkles = true;
        dust = true;
        lidPivot.rotation.set(0, 0, 0);

        if (stateTime > DURATIONS.LIGHT_LEAK && !animCompleteFired.current) {
          animCompleteFired.current = true;
          onStateChange?.(GiftState.LID_OPEN);
        }
        break;
      }

      case GiftState.LID_OPEN: {
        const openProgress = clamp(stateTime / DURATIONS.LID_OPEN, 0, 1);
        // Smooth easing — no overshoot
        const openAngle = easeOutQuart(openProgress) * MAX_LID_ANGLE;
        lidAngle = openAngle;
        lidPivot.rotation.z = openAngle;

        interiorIntensity = 2.0 + openProgress * 3.0;
        goldSparkles = openProgress > 0.15;
        dust = true;

        if (openAngle > Math.PI * 0.9) {
          burstIntensity = 5.0;
          glowEmbers = true;
        }

        const craneUp = openProgress * 0.08 * d;
        const orbitAngle = t * 0.01;
        const orbitRadius = d * (7 - openProgress);
        camPos = [
          Math.sin(orbitAngle) * orbitRadius,
          0.15 * d + craneUp,
          Math.cos(orbitAngle) * orbitRadius,
        ];
        camLookAt = [0, 0.03 * d + craneUp * 0.5, 0];
        camFov = 22 - openProgress * 3;

        if (openProgress >= 1 && !animCompleteFired.current) {
          animCompleteFired.current = true;
          onStateChange?.(GiftState.LIGHT_BURST);
        }
        break;
      }

      case GiftState.LIGHT_BURST: {
        const burstProgress = clamp(stateTime / DURATIONS.LIGHT_BURST, 0, 1);
        lidPivot.rotation.z = MAX_LID_ANGLE;
        lidAngle = MAX_LID_ANGLE;

        const burstPulse = Math.sin(stateTime * 2.5) * 0.3 + 0.7;
        burstIntensity = 8.0 * burstPulse * (1 - burstProgress * 0.3);
        interiorIntensity = 4.0;
        goldSparkles = true;
        hearts = burstProgress > 0.3;
        dust = true;
        glowEmbers = burstProgress > 0.5;

        const flyProgress = clamp(stateTime / 2.5, 0, 1);
        const easedFly = flyProgress * flyProgress * (3 - 2 * flyProgress);
        const flyRadius = d * (7 - easedFly * 2);
        const flyHeight = 0.2 * d + easedFly * 0.15 * d;
        const flyAngle = t * 0.008;
        camPos = [
          Math.sin(flyAngle) * flyRadius,
          flyHeight,
          Math.cos(flyAngle) * flyRadius,
        ];
        camLookAt = [0, 0.05 * d + easedFly * 0.05 * d, 0];
        camFov = 20 - easedFly * 3;

        if (burstProgress >= 1 && !animCompleteFired.current) {
          animCompleteFired.current = true;
          onStateChange?.(GiftState.CAMERA_ENTER);
        }
        break;
      }

      case GiftState.CAMERA_ENTER: {
        const enterProgress = clamp(stateTime / DURATIONS.CAMERA_ENTER, 0, 1);
        const eased = enterProgress * enterProgress * (3 - 2 * enterProgress);
        lidPivot.rotation.z = MAX_LID_ANGLE;
        lidAngle = MAX_LID_ANGLE;

        const flyRadius = d * (9 - eased * 2);
        const flyHeight = 0.3 * d + eased * 0.2 * d;
        const flyAngle = t * 0.005;
        camPos = [
          Math.sin(flyAngle) * flyRadius,
          flyHeight,
          Math.cos(flyAngle) * flyRadius,
        ];
        camLookAt = [0, 0.08 * d + eased * 0.05 * d, 0];
        camFov = 20 - eased * 4;

        if (enterProgress > 0.8) {
          goldSparkles = false;
          hearts = false;
          dust = false;
          glowEmbers = false;
        } else {
          goldSparkles = true;
          hearts = true;
          dust = true;
          glowEmbers = true;
        }

        interiorIntensity = 3.0 * (1 - enterProgress * 0.5);
        burstIntensity = 3.0 * (1 - enterProgress);

        if (stateTime > DURATIONS.CAMERA_ENTER && !openingCompleteFired.current) {
          openingCompleteFired.current = true;
          onOpeningComplete?.();
        }
        break;
      }

      case GiftState.REVEAL: {
        lidPivot.rotation.z = MAX_LID_ANGLE;
        lidAngle = MAX_LID_ANGLE;
        interiorIntensity = 2.0;
        dust = true;

        const contentAngle = t * 0.008;
        const contentRadius = d * 8;
        camPos = [
          Math.sin(contentAngle) * contentRadius,
          0.35 * d + Math.sin(t * 0.05) * 0.01 * d,
          Math.cos(contentAngle) * contentRadius,
        ];
        camLookAt = [0, 0.1 * d, 0];
        camFov = 18;
        break;
      }
    }

    // Apply transforms
    group.scale.set(giftScale[0], giftScale[1], giftScale[2]);
    base.position.set(baseOffset[0], baseOffset[1], baseOffset[2]);
    ribbon.position.set(
      oRP.x + ribbonOffset[0],
      oRP.y + ribbonOffset[1],
      oRP.z + ribbonOffset[2],
    );
    ribbon.rotation.set(
      oRR.x + ribbonRotOffset[0],
      oRR.y + ribbonRotOffset[1],
      oRR.z + ribbonRotOffset[2],
    );

    // Write snapshot
    snapshotRef.current = buildSnapshot({
      state: giftState,
      stateProgress: stateTime,
      masterTime: t,
      delta: safeDelta,
      camera: { position: camPos, lookAt: camLookAt, fov: camFov },
      lidAngle,
      giftScale,
      baseOffset,
      ribbonOffset,
      ribbonRotOffset,
      lighting: { interiorIntensity, burstIntensity, keyLightIntensity, fillLightIntensity },
      particles: { goldSparkles, hearts, dust, glowEmbers },
    });
  });

  return null;
}