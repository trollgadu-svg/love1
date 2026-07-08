"use client";

import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Environment,
  ContactShadows,
  Float,
  MeshReflectorMaterial,
  Sparkles,
} from "@react-three/drei";
import { EffectComposer, Bloom, DepthOfField, Noise } from "@react-three/postprocessing";
import * as THREE from "three";
import { RevealPhase } from "./types/RevealState";

/* ==========================================================================
   PREMIUM PBR MATERIALS
   ========================================================================== */

// Deep charcoal silk wrapping — slight sheen, soft roughness
function useSilkWrappingMaterial() {
  return useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#1c1a17"),
        roughness: 0.35,
        metalness: 0.05,
        clearcoat: 0.15,
        clearcoatRoughness: 0.4,
        envMapIntensity: 0.6,
        side: THREE.DoubleSide,
      }),
    [],
  );
}

// Champagne gold ribbon — reflective, metallic
function useGoldRibbonMaterial() {
  return useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#C9A84C"),
        roughness: 0.2,
        metalness: 0.6,
        clearcoat: 0.3,
        clearcoatRoughness: 0.2,
        envMapIntensity: 1.2,
        reflectivity: 0.8,
        side: THREE.DoubleSide,
      }),
    [],
  );
}

// Dark velvet interior
function useVelvetInteriorMaterial() {
  return useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#120e0a"),
        roughness: 0.9,
        metalness: 0.0,
        side: THREE.DoubleSide,
      }),
    [],
  );
}

// Warm glowing gold interior light
function useGlowPlaneMaterial() {
  return useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: new THREE.Color("#F5D76E"),
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    [],
  );
}

// Brushed gold edge trim
function useGoldEdgeMaterial() {
  return useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#8D6D1D"),
        roughness: 0.25,
        metalness: 0.8,
        envMapIntensity: 1.0,
      }),
    [],
  );
}

// Marble pedestal
function usePedestalMaterial() {
  return useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#2a2723"),
        roughness: 0.4,
        metalness: 0.1,
        clearcoat: 0.2,
        clearcoatRoughness: 0.3,
        envMapIntensity: 0.3,
      }),
    [],
  );
}

/* ==========================================================================
   MATH HELPERS
   ========================================================================== */

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/* ==========================================================================
   SCENE STATE
   ========================================================================== */

interface AnimationState {
  lidOpen: boolean;
  lidProgress: number; // 0→1
  ribbonUnwrapped: boolean;
  ribbonProgress: number; // 0→1
  bowSeparated: boolean;
  showInteriorGlow: boolean;
  dustParticles: boolean;
  cameraZoom: number; // 0→1
}

/* ==========================================================================
   GIFT BOX — BOTTOM
   ========================================================================== */

function GiftBoxBottom({ visible = true }: { visible?: boolean }) {
  const material = useSilkWrappingMaterial();
  const edgeMat = useGoldEdgeMaterial();

  return (
    <group visible={visible}>
      {/* Main box body */}
      <mesh position={[0, 0, 0]} material={material} castShadow receiveShadow>
        <boxGeometry args={[1.4, 0.6, 1.0]} />
      </mesh>

      {/* Gold edge trim — bottom front/back */}
      <mesh position={[0, 0, -0.5]} material={edgeMat}>
        <boxGeometry args={[1.4, 0.04, 0.02]} />
      </mesh>
      <mesh position={[0, 0, 0.5]} material={edgeMat}>
        <boxGeometry args={[1.4, 0.04, 0.02]} />
      </mesh>
      {/* Gold edge trim — bottom left/right */}
      <mesh position={[-0.7, 0, 0]} material={edgeMat}>
        <boxGeometry args={[0.02, 0.04, 1.0]} />
      </mesh>
      <mesh position={[0.7, 0, 0]} material={edgeMat}>
        <boxGeometry args={[0.02, 0.04, 1.0]} />
      </mesh>

      {/* Subtle silk pattern overlay */}
      <mesh position={[0, 0.301, 0]}>
        <planeGeometry args={[1.3, 0.9]} />
        <meshBasicMaterial
          color="#C9A84C"
          transparent
          opacity={0.015}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

/* ==========================================================================
   GIFT BOX — LID (HINGED)
   ========================================================================== */

function GiftBoxLid({
  open,
  progress,
}: {
  open: boolean;
  progress: number;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const material = useSilkWrappingMaterial();
  const edgeMat = useGoldEdgeMaterial();

  // Hinge rotation with easing
  useFrame(() => {
    if (!groupRef.current) return;
    if (open) {
      const targetRot = -Math.PI * 0.85; // Opens to ~153 degrees
      const eased = easeInOutCubic(clamp(progress, 0, 1));
      groupRef.current.rotation.x = targetRot * eased;
      // Slight lift
      groupRef.current.position.y = 0.35 + eased * 0.5;
      // Slight backward translation
      groupRef.current.position.z = 0.45 + eased * 0.25;
    } else {
      // Closed: micro breathing
      const breathe = Math.sin(Date.now() * 0.0015) * 0.003;
      groupRef.current.rotation.x = breathe;
      groupRef.current.position.y = 0.35 + breathe;
      groupRef.current.position.z = 0.45;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0.35, 0.45]}>
      {/* Lid box */}
      <mesh position={[0, 0.15, 0]} material={material} castShadow>
        <boxGeometry args={[1.42, 0.3, 1.02]} />
      </mesh>

      {/* Gold edge trim */}
      <mesh position={[-0.71, 0.15, 0]} material={edgeMat}>
        <boxGeometry args={[0.02, 0.3, 1.02]} />
      </mesh>
      <mesh position={[0.71, 0.15, 0]} material={edgeMat}>
        <boxGeometry args={[0.02, 0.3, 1.02]} />
      </mesh>
      <mesh position={[0, 0.15, -0.51]} material={edgeMat}>
        <boxGeometry args={[1.42, 0.3, 0.02]} />
      </mesh>

      {/* Lid top gold emblem */}
      <mesh position={[0, 0.301, 0]}>
        <planeGeometry args={[0.4, 0.3]} />
        <meshBasicMaterial
          color="#C9A84C"
          transparent
          opacity={0.06}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

/* ==========================================================================
   RIBBON — HORIZONTAL & VERTICAL WITH UNWRAP
   ========================================================================== */

function GiftRibbon({
  unwrapped,
  progress,
}: {
  unwrapped: boolean;
  progress: number;
}) {
  const hRef = useRef<THREE.Mesh>(null);
  const vRef = useRef<THREE.Mesh>(null);
  const material = useGoldRibbonMaterial();

  useFrame(() => {
    if (!hRef.current || !vRef.current) return;

    if (unwrapped) {
      const eased = easeInOutCubic(clamp(progress, 0, 1));

      // Horizontal ribbon slides off to the right, rotates, falls
      hRef.current.position.x = eased * 1.8;
      hRef.current.position.y = -eased * 0.6;
      hRef.current.rotation.z = eased * 0.4;
      hRef.current.rotation.x = eased * 0.2;

      // Vertical ribbon slides off to the left, rotates, falls
      vRef.current.position.x = -eased * 1.8;
      vRef.current.position.y = -eased * 0.6;
      vRef.current.rotation.z = -eased * 0.4;
      vRef.current.rotation.x = eased * 0.15;
    } else {
      // Idle micro-motion
      const breathe = Math.sin(Date.now() * 0.002) * 0.002;
      hRef.current.position.y = breathe;
      vRef.current.position.y = breathe;
    }
  });

  return (
    <group>
      {/* Horizontal ribbon */}
      <mesh ref={hRef} position={[0, 0, 0]} material={material} castShadow>
        <boxGeometry args={[1.45, 0.07, 0.12]} />
      </mesh>

      {/* Vertical ribbon */}
      <mesh ref={vRef} position={[0, 0, 0]} material={material} castShadow>
        <boxGeometry args={[0.12, 0.07, 1.05]} />
      </mesh>
    </group>
  );
}

/* ==========================================================================
   BOW — Separate mesh that detaches
   ========================================================================== */

function GiftBow({
  separated,
  progress,
}: {
  separated: boolean;
  progress: number;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const ribbonMat = useGoldRibbonMaterial();
  const startY = useRef(0.5);

  useFrame(() => {
    if (!groupRef.current) return;

    if (separated) {
      const eased = easeInOutCubic(clamp(progress, 0, 1));
      // Bow floats up and away slightly
      groupRef.current.position.y = 0.5 + eased * 1.2;
      groupRef.current.position.x = eased * 0.4;
      groupRef.current.position.z = eased * -0.3;
      groupRef.current.rotation.z = eased * 0.3;
      groupRef.current.rotation.x = eased * 0.2;
      // Slight scale down as it floats away
      const s = 1 - eased * 0.15;
      groupRef.current.scale.setScalar(s);
    } else {
      // Gentle floating
      const t = Date.now() * 0.001;
      groupRef.current.position.y = 0.5 + Math.sin(t * 1.2) * 0.03;
      groupRef.current.rotation.z = Math.sin(t * 0.8) * 0.05;
      groupRef.current.rotation.x = Math.sin(t * 0.6) * 0.03;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0.5, 0]}>
      {/* Left loop */}
      <mesh position={[-0.22, 0.0, 0]} rotation={[0.1, 0.2, -0.35]} material={ribbonMat}>
        <torusGeometry args={[0.16, 0.035, 8, 14, Math.PI * 1.2]} />
      </mesh>
      {/* Right loop */}
      <mesh position={[0.22, 0.0, 0]} rotation={[-0.05, -0.15, 0.35]} material={ribbonMat}>
        <torusGeometry args={[0.16, 0.035, 8, 14, Math.PI * 1.2]} />
      </mesh>
      {/* Center knot */}
      <mesh position={[0, 0.0, 0]} material={ribbonMat}>
        <sphereGeometry args={[0.065, 10, 10]} />
      </mesh>
      {/* Left tail */}
      <mesh position={[-0.15, -0.12, 0.02]} rotation={[0, 0, 0.55]} material={ribbonMat}>
        <boxGeometry args={[0.04, 0.18, 0.015]} />
      </mesh>
      {/* Right tail */}
      <mesh position={[0.15, -0.12, -0.02]} rotation={[0, 0, -0.55]} material={ribbonMat}>
        <boxGeometry args={[0.04, 0.18, 0.015]} />
      </mesh>

      {/* Gold highlight on knot */}
      <mesh position={[0, 0.02, 0.065]}>
        <sphereGeometry args={[0.03, 8, 8]} />
        <meshBasicMaterial color="#FFF3C4" transparent opacity={0.3} />
      </mesh>
    </group>
  );
}

/* ==========================================================================
   INTERIOR — Velvet lining + warm golden glow
   ========================================================================== */

function GiftInterior({
  showGlow,
  glowIntensity = 0,
}: {
  showGlow: boolean;
  glowIntensity: number;
}) {
  const glowRef = useRef<THREE.Mesh>(null);
  const velvetMat = useVelvetInteriorMaterial();
  const glowMat = useGlowPlaneMaterial();

  useFrame(() => {
    if (!glowRef.current) return;
    const mat = glowRef.current.material as THREE.MeshBasicMaterial;

    if (showGlow) {
      const targetOpacity = 0.6 + Math.sin(Date.now() * 0.003) * 0.15;
      mat.opacity += (targetOpacity - mat.opacity) * 0.05;
      const pulse = 1 + Math.sin(Date.now() * 0.002) * 0.05;
      glowRef.current.scale.setScalar(pulse);
    } else {
      mat.opacity *= 0.95;
    }
  });

  return (
    <group>
      {/* Velvet floor */}
      <mesh position={[0, -0.29, 0]} material={velvetMat}>
        <planeGeometry args={[1.2, 0.85]} />
      </mesh>

      {/* Velvet walls */}
      <mesh position={[0, 0, -0.49]} material={velvetMat}>
        <planeGeometry args={[1.2, 0.55]} />
      </mesh>
      <mesh position={[0, 0, 0.49]} material={velvetMat}>
        <planeGeometry args={[1.2, 0.55]} />
      </mesh>
      <mesh position={[-0.69, 0, 0]} rotation={[0, Math.PI / 2, 0]} material={velvetMat}>
        <planeGeometry args={[0.98, 0.55]} />
      </mesh>
      <mesh position={[0.69, 0, 0]} rotation={[0, Math.PI / 2, 0]} material={velvetMat}>
        <planeGeometry args={[0.98, 0.55]} />
      </mesh>

      {/* Golden glow plane */}
      <mesh ref={glowRef} position={[0, -0.28, 0]} material={glowMat}>
        <planeGeometry args={[1.0, 0.7]} />
      </mesh>
    </group>
  );
}

/* ==========================================================================
   PEDESTAL
   ========================================================================== */

function Pedestal() {
  const mat = usePedestalMaterial();

  return (
    <group>
      <mesh position={[0, -0.4, 0]} material={mat} receiveShadow>
        <cylinderGeometry args={[0.85, 0.95, 0.15, 32]} />
      </mesh>
      <mesh position={[0, -0.475, 0]} material={mat} receiveShadow>
        <cylinderGeometry args={[0.65, 0.85, 0.05, 32]} />
      </mesh>
      {/* Gold ring accent */}
      <mesh position={[0, -0.32, 0]}>
        <torusGeometry args={[0.8, 0.015, 12, 32]} />
        <meshPhysicalMaterial
          color="#C9A84C"
          roughness={0.2}
          metalness={0.8}
          envMapIntensity={0.6}
        />
      </mesh>
    </group>
  );
}

/* ==========================================================================
   DUST PARTICLES — Escape from opening
   ========================================================================== */

function DustParticles({ active = false }: { active?: boolean }) {
  const count = 60;
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const particles = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI * 0.5;
      return {
        startPos: new THREE.Vector3(
          (Math.random() - 0.5) * 0.8,
          -0.2,
          (Math.random() - 0.5) * 0.6,
        ),
        velocity: new THREE.Vector3(
          Math.sin(theta) * Math.sin(phi) * (0.3 + Math.random() * 0.6),
          0.6 + Math.random() * 1.2,
          Math.cos(theta) * Math.sin(phi) * (0.3 + Math.random() * 0.6),
        ),
        scale: 0.005 + Math.random() * 0.015,
        life: 0,
        speed: 0.3 + Math.random() * 0.5,
        phase: Math.random() * Math.PI * 2,
      };
    });
  }, [count]);

  useFrame((state) => {
    if (!meshRef.current || !active) return;
    const t = state.clock.getElapsedTime();

    particles.forEach((p, i) => {
      p.life += 0.008;
      const age = clamp(p.life, 0, 1);
      const fadeOut = 1 - age;

      // Spiral upward motion
      const spiralX = Math.sin(t * 0.5 + p.phase) * 0.1 * age;
      const spiralZ = Math.cos(t * 0.5 + p.phase) * 0.1 * age;

      dummy.position.set(
        p.startPos.x + p.velocity.x * age + spiralX,
        p.startPos.y + p.velocity.y * age * 0.8 + Math.sin(t * p.speed + p.phase) * 0.05,
        p.startPos.z + p.velocity.z * age + spiralZ,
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
      <sphereGeometry args={[1, 4, 4]} />
      <meshBasicMaterial color="#F5D76E" transparent opacity={0.5} depthWrite={false} />
    </instancedMesh>
  );
}

/* ==========================================================================
   FLOATING GOLD SPARKLES — Ambient
   ========================================================================== */

function AmbientSparkles({ active = false }: { active?: boolean }) {
  return (
    <Sparkles
      count={active ? 40 : 15}
      scale={[3, 1.5, 3]}
      size={0.03}
      speed={0.4}
      color="#C9A84C"
      opacity={active ? 0.8 : 0.3}
    />
  );
}

/* ==========================================================================
   CINEMATIC CAMERA
   ========================================================================== */

function CameraController({ phase }: { phase: RevealPhase }) {
  const { camera } = useThree();
  const isAwakening = phase === RevealPhase.BOX_AWAKENING;
  const isOpening =
    phase === RevealPhase.BOX_OPENING ||
    phase === RevealPhase.LIGHT_BLOOM ||
    phase === RevealPhase.READY_FOR_PHASE_2B;
  const isRibbon = phase === RevealPhase.RIBBON_RELEASE;

  // Track camera target state
  const state = useRef({
    orbitAngle: 0,
    orbitRadius: 3.2,
    targetHeight: 0.1,
    zoom: 0,
    focusDistance: 2.8,
    tilt: 0,
  });

  useFrame(() => {
    const t = Date.now() * 0.001;
    const s = state.current;

    if (isAwakening) {
      // Slow reveal orbit — circling in
      s.orbitAngle += 0.002;
      s.orbitRadius = lerp(s.orbitRadius, 2.8, 0.005);
      s.targetHeight = lerp(s.targetHeight, 0.25, 0.01);
      s.tilt = lerp(s.tilt, 0.05, 0.005);
      s.zoom = lerp(s.zoom, 0.15, 0.005);
    } else if (isRibbon) {
      // Closer orbit, slight anticipation
      s.orbitAngle += 0.003;
      s.orbitRadius = lerp(s.orbitRadius, 2.4, 0.008);
      s.targetHeight = lerp(s.targetHeight, 0.2, 0.01);
      s.tilt = lerp(s.tilt, 0.08, 0.008);
      s.zoom = lerp(s.zoom, 0.3, 0.01);
    } else if (isOpening) {
      // Moves in closer, looks down into the box
      s.orbitAngle += 0.0015;
      s.orbitRadius = lerp(s.orbitRadius, 2.0, 0.005);
      s.targetHeight = lerp(s.targetHeight, 0.35, 0.01);
      s.tilt = lerp(s.tilt, 0.15, 0.008);
      s.zoom = lerp(s.zoom, 0.6, 0.01);
    } else {
      // Idle — slow gentle orbit
      s.orbitAngle += 0.001;
      s.orbitRadius = lerp(s.orbitRadius, 3.2, 0.003);
      s.targetHeight = lerp(s.targetHeight, 0.1, 0.005);
      s.tilt = lerp(s.tilt, 0.02, 0.003);
      s.zoom *= 0.995;
    }

    // Apply camera position
    const rad = s.orbitRadius;
    const angle = s.orbitAngle + Math.sin(t * 0.05) * 0.05; // micro wobble
    const height = s.targetHeight + Math.sin(t * 0.08) * 0.04; // breathing

    camera.position.x = Math.sin(angle) * rad;
    camera.position.z = Math.cos(angle) * rad;
    camera.position.y = height;

    // Always look at the gift center
    camera.lookAt(0, 0.1, 0);

    // Subtle tilt (roll)
    camera.rotation.z = Math.sin(t * 0.03) * s.tilt * 0.1;
  });

  return null;
}

/* ==========================================================================
   LIGHTING SETUP
   ========================================================================== */

function Lighting() {
  return (
    <>
      {/* Ambient fill */}
      <ambientLight intensity={0.15} color="#332211" />

      {/* Key light — warm gold from top-right */}
      <directionalLight
        position={[3, 5, 2]}
        intensity={0.8}
        color="#ffd700"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />

      {/* Fill light — cool from left */}
      <directionalLight
        position={[-3, 2, -1]}
        intensity={0.2}
        color="#6688cc"
      />

      {/* Top spot — dramatic */}
      <spotLight
        position={[0, 4, 0]}
        angle={0.4}
        penumbra={0.6}
        intensity={0.4}
        color="#ffd700"
        castShadow
        distance={8}
      />

      {/* Warm accent from behind */}
      <pointLight
        position={[0, 1.5, -2]}
        intensity={0.3}
        color="#ff8844"
        distance={5}
      />

      {/* Interior glow spotlight */}
      <pointLight
        position={[0, -0.1, 0]}
        intensity={0}
        color="#F5D76E"
        distance={3}
        decay={2}
      />
    </>
  );
}

/* ==========================================================================
   GIFT COMPOSITE
   ========================================================================== */

function GiftBox({ phase }: { phase: RevealPhase }) {
  const anim = useRef<AnimationState>({
    lidOpen: false,
    lidProgress: 0,
    ribbonUnwrapped: false,
    ribbonProgress: 0,
    bowSeparated: false,
    showInteriorGlow: false,
    dustParticles: false,
    cameraZoom: 0,
  });

  const isAwakening = phase === RevealPhase.BOX_AWAKENING;
  const isRibbon = phase === RevealPhase.RIBBON_RELEASE;
  const isOpening =
    phase === RevealPhase.BOX_OPENING ||
    phase === RevealPhase.LIGHT_BLOOM ||
    phase === RevealPhase.READY_FOR_PHASE_2B;

  // Trigger animations
  useEffect(() => {
    if (isRibbon) {
      const t1 = setTimeout(() => {
        anim.current.ribbonUnwrapped = true;
      }, 400);
      const t2 = setTimeout(() => {
        anim.current.bowSeparated = true;
      }, 1000);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }
  }, [isRibbon]);

  useEffect(() => {
    if (isOpening) {
      const t1 = setTimeout(() => {
        anim.current.lidOpen = true;
        anim.current.showInteriorGlow = true;
      }, 800);
      const t2 = setTimeout(() => {
        anim.current.dustParticles = true;
      }, 1600);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }
  }, [isOpening]);

  // Animate progress values
  useFrame(() => {
    if (anim.current.ribbonUnwrapped) {
      anim.current.ribbonProgress = Math.min(anim.current.ribbonProgress + 0.008, 1);
    }
    if (anim.current.bowSeparated) {
      anim.current.bowSeparated = true;
    }
    if (anim.current.lidOpen) {
      anim.current.lidProgress = Math.min(anim.current.lidProgress + 0.006, 1);
    }
    if (anim.current.cameraZoom < 1 && isOpening) {
      anim.current.cameraZoom = Math.min(anim.current.cameraZoom + 0.004, 1);
    }
  });

  return (
    <group>
      {/* Pedestal */}
      <Pedestal />

      {/* Main gift assembly */}
      <group position={[0, -0.1, 0]}>
        {/* Box bottom */}
        <GiftBoxBottom />

        {/* Interior (behind main box position) */}
        <GiftInterior
          showGlow={anim.current.showInteriorGlow}
          glowIntensity={anim.current.lidProgress}
        />

        {/* Ribbon */}
        <GiftRibbon
          unwrapped={anim.current.ribbonUnwrapped}
          progress={anim.current.ribbonProgress}
        />

        {/* Bow */}
        <GiftBow
          separated={anim.current.bowSeparated}
          progress={anim.current.bowSeparated ? anim.current.ribbonProgress : 0}
        />

        {/* Lid */}
        <GiftBoxLid
          open={anim.current.lidOpen}
          progress={anim.current.lidProgress}
        />

        {/* Dust particles from opening */}
        <DustParticles active={anim.current.dustParticles} />
      </group>
    </group>
  );
}

/* ==========================================================================
   MAIN 3D SCENE
   ========================================================================== */

interface ThreeGiftSceneProps {
  phase: RevealPhase;
  onReady?: () => void;
}

export default function ThreeGiftScene({ phase, onReady }: ThreeGiftSceneProps) {
  const isActive = phase !== RevealPhase.COUNTDOWN_ACTIVE;
  const showBloom =
    phase === RevealPhase.LIGHT_BLOOM ||
    phase === RevealPhase.READY_FOR_PHASE_2B;

  return (
    <div className="w-full h-full min-h-[300px] sm:min-h-[400px] lg:min-h-[500px]">
      <Canvas
        camera={{ position: [0.5, 0.2, 3.5], fov: 28, near: 0.01, far: 10 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          stencil: false,
          depth: true,
        }}
        shadows="soft"
        onCreated={onReady}
      >
        {/* HDR Environment */}
        <Environment preset="night" />
        <color attach="background" args={["#000000"]} />

        {/* Lighting */}
        <Lighting />

        {/* Pedestal reflection */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.55, 0]} receiveShadow>
          <planeGeometry args={[4, 4]} />
          <MeshReflectorMaterial
            blur={[300, 100]}
            resolution={512}
            mixBlur={0.8}
            mixStrength={0.3}
            roughness={0.6}
            depthScale={0.01}
            minDepthThreshold={0.2}
            maxDepthThreshold={0.8}
            color="#0a0a0a"
            metalness={0.1}
          />
        </mesh>

        {/* Gift */}
        <Float
          speed={1.0}
          rotationIntensity={0.01}
          floatIntensity={0.03}
          enabled={!isActive}
        >
          <GiftBox phase={phase} />
        </Float>

        {/* Contact shadow */}
        <ContactShadows
          position={[0, -0.45, 0]}
          opacity={0.5}
          scale={2.5}
          blur={3}
          far={1.2}
          frames={1}
        />

        {/* Ambient sparkles */}
        <AmbientSparkles active={showBloom} />

        {/* Camera */}
        <CameraController phase={phase} />

       
        <EffectComposer multisampling={0} enableNormalPass={false}>
          
          <Bloom
            intensity={showBloom ? 0.8 : 0.2}
            luminanceThreshold={0.6}
            luminanceSmoothing={0.9}
            mipmapBlur
          />
        
          <DepthOfField
            focusDistance={0.15}
            focalLength={0.05}
            bokehScale={showBloom ? 1.2 : 0.6}
            height={480}
          />
       
          <Noise opacity={0.015} />
        </EffectComposer>
      </Canvas>
    </div>
  );
}