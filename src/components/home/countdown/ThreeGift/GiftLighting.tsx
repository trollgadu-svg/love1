"use client";

import { useRef, Suspense } from "react";
import { useFrame } from "@react-three/fiber";
import { Environment, ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import { type AnimationSnapshot } from "./GiftTypes";
import { LIGHTING } from "./GiftConstants";

/**
 * GiftLighting — studio lighting setup.
 *
 * No animation logic. Only reads intensity values from the animator's snapshot.
 * HDR Environment, Key/Fill/Rim lights, interior glow, burst light, contact shadows.
 */

interface GiftLightingProps {
  snapshotRef: React.MutableRefObject<AnimationSnapshot>;
}

export default function GiftLighting({ snapshotRef }: GiftLightingProps) {
  const interiorLightRef = useRef<THREE.PointLight>(null);
  const burstLightRef = useRef<THREE.PointLight>(null);
  const keyLightRef = useRef<THREE.DirectionalLight>(null);

  useFrame(() => {
    const snap = snapshotRef.current;
    if (!snap?.lighting) return;

    // Interior light
    if (interiorLightRef.current) {
      interiorLightRef.current.intensity = snap.lighting.interiorIntensity;
      const warmth = Math.min(snap.lighting.interiorIntensity / 4, 1);
      interiorLightRef.current.color.setHSL(0.1 - warmth * 0.03, 0.85, 0.4 + warmth * 0.2);
    }

    // Burst light
    if (burstLightRef.current) {
      burstLightRef.current.intensity = snap.lighting.burstIntensity;
      const warmth = Math.min(snap.lighting.burstIntensity / 8, 1);
      burstLightRef.current.color.setHSL(0.1 - warmth * 0.02, 0.9, 0.5 + warmth * 0.2);
    }

    // Key light
    if (keyLightRef.current) {
      keyLightRef.current.intensity = snap.lighting.keyLightIntensity;
    }
  });

  return (
    <>
      {/* HDR Environment for rich reflections */}
      <Suspense fallback={null}>
        <Environment
          preset="sunset"
          backgroundIntensity={0.3}
          backgroundBlurriness={0.9}
        />
      </Suspense>

      <ambientLight intensity={LIGHTING.AMBIENT_INTENSITY} color="#FFE4B5" />

      {/* KEY LIGHT */}
      <directionalLight
        ref={keyLightRef}
        name="keyLight"
        position={[3.5, 5.5, 4]}
        intensity={LIGHTING.KEY_INTENSITY}
        color="#FFD700"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.001}
        shadow-normalBias={0.02}
        shadow-radius={5}
      />

      {/* FILL LIGHT */}
      <directionalLight
        position={[-3.5, 2.5, 1.5]}
        intensity={LIGHTING.FILL_INTENSITY}
        color="#FFB366"
      />

      {/* RIM LIGHT */}
      <directionalLight
        position={[0.5, 3.5, -5]}
        intensity={LIGHTING.RIM_INTENSITY}
        color="#FF9944"
      />

      {/* TOP ACCENT */}
      <spotLight
        position={[0, 7, 0.5]}
        angle={0.2}
        penumbra={0.85}
        intensity={LIGHTING.TOP_ACCENT_INTENSITY}
        color="#FFE4B5"
        castShadow
        distance={12}
        shadow-mapSize-width={512}
        shadow-mapSize-height={512}
      />

      {/* WARM BACK ACCENT */}
      <pointLight
        position={[2.5, 1.5, -4]}
        intensity={LIGHTING.BACK_ACCENT_INTENSITY}
        color="#FF8844"
        distance={6}
      />

      {/* UNDER GLOW */}
      <pointLight
        position={[0, -0.8, 0]}
        intensity={LIGHTING.UNDER_GLOW_INTENSITY}
        color="#FF6633"
        distance={4}
      />

      {/* INTERIOR GOLDEN GLOW */}
      <pointLight
        ref={interiorLightRef}
        position={[0, 0.05, 0]}
        intensity={0}
        color="#F5D76E"
        distance={5}
        decay={1.5}
      />

      {/* BURST LIGHT — volumetric golden explosion */}
      <pointLight
        ref={burstLightRef}
        position={[0, 0.5, 0]}
        intensity={0}
        color="#FFD700"
        distance={8}
        decay={0.8}
      />

      {/* Soft contact shadow */}
      <ContactShadows
        position={[0, -0.55, 0]}
        opacity={LIGHTING.CONTACT_SHADOW_OPACITY}
        scale={LIGHTING.CONTACT_SHADOW_SCALE}
        blur={LIGHTING.CONTACT_SHADOW_BLUR}
        far={1.5}
        frames={1}
        color="#8B7355"
      />

      {/* Luxury pedestal glow */}
      <mesh position={[0, -0.55, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3, 3]} />
        <meshBasicMaterial
          color="#1a1108"
          transparent
          opacity={0.12}
          depthWrite={false}
        />
      </mesh>

      {/* Ground ring */}
      <mesh position={[0, -0.54, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.3, 0.45, 64]} />
        <meshBasicMaterial
          color="#C9A84C"
          transparent
          opacity={0.06}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Golden rim light ring */}
      <mesh position={[0, -0.53, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.25, 0.3, 64]} />
        <meshBasicMaterial
          color="#FFD700"
          transparent
          opacity={0.04}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>
    </>
  );
}