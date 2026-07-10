"use client";

import React, { Suspense, useEffect, useState, useCallback, useRef, useMemo } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { AdaptiveDpr, AdaptiveEvents, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import GiftModel from "./GiftModel";
import GiftLighting from "./GiftLighting";
import GiftCamera from "./GiftCamera";
import GiftAnimator from "./GiftAnimator";
import GiftParticles from "./GiftParticles";
import { GiftState, type AnimationSnapshot, type ModelRefs } from "./GiftTypes";

/**
 * GiftScene — Orchestrator component.
 *
 * Owns only: Canvas, Suspense, Model, Animator, Camera, Lighting, Particles.
 * Calculates model bounds once and provides boundingSphereRadius to subsystems.
 */

/** Model bounds result */
interface ModelBounds {
  centerOffset: THREE.Vector3;
  normalizeScale: number;
  boundingSphereRadius: number;
}

/** Compute model bounds from GLB scene */
function useModelBounds(): ModelBounds {
  const { scene } = useGLTF("/models/gift/loveverse-gift.glb");

  const bounds = useMemo(() => {
    const box = new THREE.Box3().setFromObject(scene);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z);
    const TARGET_SIZE = 1;
    const normalizeScale = TARGET_SIZE / maxDim;
    const radius = size.clone().multiplyScalar(0.5).length() * normalizeScale;
    const centerOffset = center.clone().multiplyScalar(-normalizeScale);

    console.log("RAW SIZE", size);
    console.log("MAX DIM", maxDim);
    console.log("NORMALIZE", normalizeScale);
    console.log("RADIUS", radius);

    return { centerOffset, normalizeScale, boundingSphereRadius: radius };
  }, [scene]);

  return bounds;
}

// ---------------------------------------------------------------------------
// SceneContent — inner scene with R3F hooks
// ---------------------------------------------------------------------------
function SceneContent({
  giftState,
  onStateChange,
  onOpeningComplete,
}: {
  giftState: GiftState;
  onStateChange: (state: GiftState) => void;
  onOpeningComplete?: () => void;
}) {
  const bounds = useModelBounds();
  const snapshotRef = useRef<AnimationSnapshot>({} as AnimationSnapshot);
  const modelRef = useRef<ModelRefs>(null);

  // Memoize modelRefs for animator
  const animModelRefs = useMemo(() => {
    const m = modelRef.current;
    if (!m) return null;
    return m;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modelRef.current?.group, modelRef.current?.base, modelRef.current?.lidPivot, modelRef.current?.ribbon]);

  return (
    <>
      <GiftLighting snapshotRef={snapshotRef} />
      <GiftModel ref={modelRef} boundingSphereRadius={bounds.boundingSphereRadius} centerOffset={bounds.centerOffset} normalizeScale={bounds.normalizeScale} />
     <GiftAnimator
        giftState={giftState}
        onStateChange={onStateChange}
        onOpeningComplete={onOpeningComplete}
        modelRefs={animModelRefs}
        boundingSphereRadius={bounds.boundingSphereRadius}
        isVisible={true}
        snapshotRef={snapshotRef}
      /> 
      <GiftCamera snapshotRef={snapshotRef} boundingSphereRadius={bounds.boundingSphereRadius} />
      <GiftParticles snapshotRef={snapshotRef} />
    </>
  );
}

// ---------------------------------------------------------------------------
// Loading fallback
// ---------------------------------------------------------------------------
function LoadingFallback() {
  return (
    <div className="w-full h-full min-h-[300px] sm:min-h-[400px] lg:min-h-[500px] flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div
          className="w-12 h-12 rounded-full animate-spin"
          style={{ border: "2px solid rgba(201,168,76,0.15)", borderTopColor: "#C9A84C" }}
        />
        <span className="text-xs uppercase tracking-[0.2em] font-light" style={{ color: "rgba(201,168,76,0.6)" }}>
          Preparing your gift...
        </span>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// GiftScene — Orchestrator
// ---------------------------------------------------------------------------
interface GiftSceneProps {
  /** Initial gift state */
  initialGiftState?: GiftState;
  /** Called when the 3D scene is ready */
  onReady?: () => void;
  /** Called when the gift opening sequence finishes */
  onRevealStart?: () => void;
}

export default function GiftScene({
  initialGiftState = GiftState.COUNTDOWN,
  onReady,
  onRevealStart,
}: GiftSceneProps) {
  const [isClient, setIsClient] = useState(false);
  const readyCalled = useRef(false);
  const [giftState, setGiftState] = useState<GiftState>(initialGiftState);
  const openingCompleteFired = useRef(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleCreated = useCallback(() => {
    if (!readyCalled.current) {
      readyCalled.current = true;
      onReady?.();
    }
  }, [onReady]);

  const handleStateChange = useCallback((newState: GiftState) => {
    setGiftState(newState);
  }, []);

  const handleOpeningComplete = useCallback(() => {
    if (!openingCompleteFired.current) {
      openingCompleteFired.current = true;
      onRevealStart?.();
    }
  }, [onRevealStart]);

  if (!isClient) return <LoadingFallback />;

  return (
    <div className="w-full h-full min-h-[400px] sm:min-h-[500px] lg:min-h-[600px] xl:min-h-[700px]">
      <Suspense fallback={<LoadingFallback />}>
        <Canvas
          dpr={[1, 1.5]}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
            stencil: false,
            depth: true,
            toneMapping: 3,
            toneMappingExposure: 1.0,
          }}
          shadows="percentage"
          onCreated={handleCreated}
          style={{ width: "100%", height: "100%", position: "absolute", top: 0, left: 0 }}
        >
          <AdaptiveDpr pixelated />
          <AdaptiveEvents />
          <color attach="background" args={["#000000"]} />
          <SceneContent
            giftState={giftState}
            onStateChange={handleStateChange}
            onOpeningComplete={handleOpeningComplete}
          />
        </Canvas>
      </Suspense>
    </div>
  );
}