"use client";

import { useRef, useEffect, forwardRef, useImperativeHandle, useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import type { ModelRefs } from "./GiftTypes";

interface GiftModelProps {
  /** Bounding sphere radius from scene-level calc */
  boundingSphereRadius: number;
  /** Center offset to normalize model origin */
  centerOffset: THREE.Vector3;
  /** Scale to normalize model to unit size */
  normalizeScale: number;
  /** Enable debug helpers */
  debug?: boolean;
}

/**
 * GiftModel — loads the GLB model and exposes refs for the animator.
 *
 * No animation logic. No useFrame. No state. No Box3 world calculations.
 * The pivot hierarchy is:
 *   Gift (group)
 *   ├── Base
 *   ├── Ribbon
 *   └── LidPivot
 *       └── Gift_Lid
 *
 * Only the LidPivot rotates — the mesh stays visually in the same position.
 */
const GiftModel = forwardRef<ModelRefs, GiftModelProps>(function GiftModel(
  { boundingSphereRadius, centerOffset, normalizeScale, debug = false },
  ref,
) {
  const { nodes, materials } = useGLTF("/models/gift/loveverse-gift.glb");
  console.log(nodes);

  const groupRef = useRef<THREE.Group>(null);
  const baseRef = useRef<THREE.Mesh>(null);
  const lidPivotRef = useRef<THREE.Group>(null);
  const ribbonRef = useRef<THREE.Mesh>(null);

  /** Compute hinge Z from lid geometry bounding box — gift boxes typically hinge on the back edge (Z) */
  const hingeZ = useMemo(() => {
    const lidGeom = (nodes.Gift_Lid as THREE.Mesh).geometry;
    lidGeom.computeBoundingBox();
    const box = lidGeom.boundingBox!;
    // Back edge of lid geometry — small offset for thickness
    return box.min.z - 0.02;
  }, [nodes.Gift_Lid]);

  /** Store original ribbon transforms once */
  const origData = useMemo(
    () => ({
      ribbonPos: new THREE.Vector3(),
      ribbonRot: new THREE.Euler(),
    }),
    [],
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      if (ribbonRef.current) {
        origData.ribbonPos.copy(ribbonRef.current.position);
        origData.ribbonRot.copy(ribbonRef.current.rotation);
      }
    }, 0);
    return () => clearTimeout(timer);
  }, [origData]);

  useImperativeHandle(
    ref,
    () => ({
      get group() { return groupRef.current!; },
      get base() { return baseRef.current!; },
      get lidPivot() { return lidPivotRef.current!; },
      get ribbon() { return ribbonRef.current!; },
      get origRibbonPos() { return origData.ribbonPos; },
      get origRibbonRot() { return origData.ribbonRot; },
    }),
    [origData],
  );

  const lidGeom = (nodes.Gift_Lid as THREE.Mesh).geometry;
  const baseGeom = (nodes.Gift_Base as THREE.Mesh).geometry;
  const ribbonGeom = (nodes.Gift_Ribbon as THREE.Mesh).geometry;

  return (
    <group
      ref={groupRef}
      position={centerOffset.toArray() as [number, number, number]}
      scale={normalizeScale}
      dispose={null}
    >
      {/* LidPivot at hinge point on Z axis — only rotation applied by animator */}
      <group ref={lidPivotRef} position={[0,0,hingeZ]}>
        <mesh
          geometry={lidGeom}
          material={materials.M_BTop}
          position={[0, 0, -hingeZ]}
          castShadow
          receiveShadow
        />
      </group>

      {/* Gift Base */}
      <mesh ref={baseRef} geometry={baseGeom} material={materials.M_BBottom} castShadow receiveShadow />

      {/* Gift Ribbon */}
      <mesh ref={ribbonRef} geometry={ribbonGeom} material={materials.M_Lines} castShadow receiveShadow />
    </group>
  );
});

export default GiftModel;

useGLTF.preload("/models/gift/loveverse-gift.glb");