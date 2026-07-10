"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { type AnimationSnapshot } from "./GiftTypes";
import { PARTICLES, easeOutCubic, clamp } from "./GiftConstants";

/**
 * GiftParticles — GPU-friendly particle systems.
 *
 * Gold sparkles, dust, floating hearts, glow embers.
 * Receives activation flags from the animator's AnimationSnapshot.
 * Maximum ~300 total particles. Uses instanced meshes.
 */

interface GiftParticlesProps {
  snapshotRef: React.MutableRefObject<AnimationSnapshot>;
}

/** Dust particles — tiny floating golden motes */
function LuxuryDust({ active, snapRef }: { active: boolean; snapRef: React.MutableRefObject<AnimationSnapshot> }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const count = PARTICLES.DUST_COUNT;

  const particles = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      pos: new THREE.Vector3(
        (Math.random() - 0.5) * 2.5,
        (Math.random() - 0.5) * 2.0,
        (Math.random() - 0.5) * 2.5,
      ),
      speed: 0.01 + Math.random() * 0.04,
      phase: Math.random() * Math.PI * 2,
      scale: 0.0015 + Math.random() * 0.006,
      floatAmp: 0.005 + Math.random() * 0.02,
      floatSpeed: 0.3 + Math.random() * 0.7,
    }));
  }, []);

  useFrame(() => {
    if (!meshRef.current || !active) return;
    const t = snapRef.current.masterTime;
    particles.forEach((p, i) => {
      dummy.position.set(
        p.pos.x + Math.sin(t * p.floatSpeed + p.phase) * p.floatAmp,
        p.pos.y + Math.cos(t * p.floatSpeed * 0.6 + p.phase) * p.floatAmp * 0.5,
        p.pos.z + Math.sin(t * p.floatSpeed * 0.8 + p.phase * 1.3) * p.floatAmp,
      );
      dummy.scale.setScalar(p.scale);
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  if (!active) return null;
  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <circleGeometry args={[1, 6]} />
      <meshBasicMaterial color="#C9A84C" transparent opacity={0.12} depthWrite={false} blending={THREE.AdditiveBlending} />
    </instancedMesh>
  );
}

/** Gold sparkles — tiny glittering points */
function GoldSparkles({ active, snapRef }: { active: boolean; snapRef: React.MutableRefObject<AnimationSnapshot> }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const count = PARTICLES.SPARKLE_COUNT;

  const particles = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      pos: new THREE.Vector3(
        (Math.random() - 0.5) * 1.5,
        (Math.random() - 0.5) * 1.0,
        (Math.random() - 0.5) * 1.5,
      ),
      twinkleSpeed: 1.0 + Math.random() * 3.0,
      phase: Math.random() * Math.PI * 2,
      scale: 0.002 + Math.random() * 0.01,
    }));
  }, []);

  useFrame(() => {
    if (!meshRef.current || !active) return;
    const t = snapRef.current.masterTime;
    particles.forEach((p, i) => {
      const twinkle = 0.2 + 0.8 * Math.sin(t * p.twinkleSpeed + p.phase);
      dummy.position.set(
        p.pos.x + Math.sin(t * 0.3 + p.phase) * 0.02,
        p.pos.y + Math.cos(t * 0.4 + p.phase * 1.2) * 0.02,
        p.pos.z + Math.sin(t * 0.35 + p.phase * 0.8) * 0.02,
      );
      dummy.scale.setScalar(p.scale * twinkle);
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  if (!active) return null;
  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <dodecahedronGeometry args={[1, 0]} />
      <meshBasicMaterial color="#F5D76E" transparent opacity={0.6} depthWrite={false} blending={THREE.AdditiveBlending} />
    </instancedMesh>
  );
}

/** Glow embers — rising ember particles */
function GlowEmbers({ active, snapRef }: { active: boolean; snapRef: React.MutableRefObject<AnimationSnapshot> }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const count = PARTICLES.EMBER_COUNT;

  const particles = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      startPos: new THREE.Vector3(
        (Math.random() - 0.5) * 0.6,
        -0.05 + Math.random() * 0.1,
        (Math.random() - 0.5) * 0.6,
      ),
      velocity: new THREE.Vector3(
        (Math.random() - 0.5) * 0.15,
        0.1 + Math.random() * 0.3,
        (Math.random() - 0.5) * 0.15,
      ),
      scale: 0.005 + Math.random() * 0.02,
      life: Math.random() * 2.0,
      maxLife: 2.0 + Math.random() * 3.0,
      phase: Math.random() * Math.PI * 2,
      wobble: 0.2 + Math.random() * 0.5,
    }));
  }, []);

  useFrame((state) => {
    if (!meshRef.current || !active) return;
    const t = snapRef.current.masterTime;
    const delta = Math.min(state.clock.getDelta(), 0.05);
    particles.forEach((p, i) => {
      p.life += delta * 0.2;
      const age = p.life / p.maxLife;
      if (age > 1) {
        p.life = 0;
        p.startPos.set((Math.random() - 0.5) * 0.6, -0.05, (Math.random() - 0.5) * 0.6);
      }
      const fadeOut = 1 - easeOutCubic(clamp(age, 0, 1));
      const wobbleX = Math.sin(t * p.wobble + p.phase) * 0.02;
      const wobbleZ = Math.cos(t * p.wobble * 0.7 + p.phase) * 0.02;
      dummy.position.set(
        p.startPos.x + p.velocity.x * age + wobbleX,
        p.startPos.y + p.velocity.y * age,
        p.startPos.z + p.velocity.z * age + wobbleZ,
      );
      dummy.scale.setScalar(p.scale * fadeOut);
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  if (!active) return null;
  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 6, 6]} />
      <meshBasicMaterial color="#FF6633" transparent opacity={0.4} depthWrite={false} blending={THREE.AdditiveBlending} />
    </instancedMesh>
  );
}

/** Floating hearts — subtle love hearts */
function FloatingHearts({ active, snapRef }: { active: boolean; snapRef: React.MutableRefObject<AnimationSnapshot> }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const count = PARTICLES.HEART_COUNT;

  const particles = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      startPos: new THREE.Vector3(
        (Math.random() - 0.5) * 0.6,
        0.05 + Math.random() * 0.15,
        (Math.random() - 0.5) * 0.6,
      ),
      velocity: new THREE.Vector3(
        (Math.random() - 0.5) * 0.3,
        0.2 + Math.random() * 0.6,
        (Math.random() - 0.5) * 0.3,
      ),
      scale: 0.01 + Math.random() * 0.025,
      life: Math.random() * 3.0,
      maxLife: 3.0 + Math.random() * 4.0,
      phase: Math.random() * Math.PI * 2,
      wobble: 0.3 + Math.random() * 0.8,
    }));
  }, []);

  useFrame((state) => {
    if (!meshRef.current || !active) return;
    const t = snapRef.current.masterTime;
    const delta = Math.min(state.clock.getDelta(), 0.05);
    particles.forEach((p, i) => {
      p.life += delta * 0.12;
      const age = p.life / p.maxLife;
      if (age > 1) {
        p.life = 0;
        p.startPos.set((Math.random() - 0.5) * 0.6, 0.05, (Math.random() - 0.5) * 0.6);
      }
      const fadeOut = 1 - age;
      const wobbleX = Math.sin(t * p.wobble + p.phase) * 0.03;
      const wobbleZ = Math.cos(t * p.wobble * 0.7 + p.phase) * 0.03;
      const floatY = Math.sin(t * 0.4 + p.phase) * 0.015;
      dummy.position.set(
        p.startPos.x + p.velocity.x * age + wobbleX,
        p.startPos.y + p.velocity.y * age + floatY,
        p.startPos.z + p.velocity.z * age + wobbleZ,
      );
      dummy.scale.setScalar(p.scale * easeOutCubic(Math.max(0, fadeOut)));
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  if (!active) return null;
  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 6, 6]} />
      <meshBasicMaterial color="#FF6B8A" transparent opacity={0.35} depthWrite={false} blending={THREE.AdditiveBlending} />
    </instancedMesh>
  );
}

/** GiftParticles — composite particle system */
export default function GiftParticles({ snapshotRef }: GiftParticlesProps) {
  // Read flags safely during render — snapshot may not be initialized yet
  const particles = snapshotRef.current?.particles;

  return (
    <group>
      <LuxuryDust active={particles?.dust ?? false} snapRef={snapshotRef} />
      <GoldSparkles active={particles?.goldSparkles ?? false} snapRef={snapshotRef} />
      <GlowEmbers active={particles?.glowEmbers ?? false} snapRef={snapshotRef} />
      <FloatingHearts active={particles?.hearts ?? false} snapRef={snapshotRef} />
    </group>
  );
}