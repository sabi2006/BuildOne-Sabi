"use client";

/**
 * Home page 3D: a small two-storey frame building that assembles itself in the order it is built on site
 * (P.C.C. and footings, columns, beams, slab, brick walls, plaster) and loops. Purely illustrative.
 */
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, ContactShadows } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

export const STAGES = [
  { key: "foundation", label: "Footings & P.C.C." },
  { key: "columns", label: "Columns" },
  { key: "beams", label: "Beams" },
  { key: "slab", label: "Slabs" },
  { key: "walls", label: "Brick walls" },
  { key: "plaster", label: "Plaster finish" },
] as const;

const STAGE_SECONDS = 1.6;
const HOLD_SECONDS = 2.4;
const LOOP = STAGES.length * STAGE_SECONDS + HOLD_SECONDS;

// plan: 3 × 2 bays, 3 m each; two storeys of 3 m
const XS = [-4.5, -1.5, 1.5, 4.5];
const ZS = [-3, 0, 3];
const STOREY = 3;
const FLOORS = 2;
const COL = 0.32;
const BEAM_D = 0.4;
const WALL_T = 0.24;

const C = {
  pcc: "#94a3b8",
  footing: "#3b82f6",
  concrete: "#7c8aa0",
  brick: "#b4512f",
  plaster: "#e7e3da",
  slab: "#8a97ab",
};

type Part = { pos: [number, number, number]; size: [number, number, number]; color: string; stage: number; order: number };

function buildParts(): Part[] {
  const parts: Part[] = [];
  let order = 0;
  for (const x of XS) for (const z of ZS) {
    parts.push({ pos: [x, -0.95, z], size: [1.5, 0.1, 1.5], color: C.pcc, stage: 0, order: order });
    parts.push({ pos: [x, -0.7, z], size: [1.2, 0.4, 1.2], color: C.footing, stage: 0, order: order++ });
  }
  for (let f = 0; f < FLOORS; f++) {
    const y0 = f * STOREY - 0.5;
    order = 0;
    for (const x of XS) for (const z of ZS) parts.push({ pos: [x, y0 + STOREY / 2, z], size: [COL, STOREY, COL], color: C.concrete, stage: 1, order: order++ + f * 12 });
    const yb = y0 + STOREY - BEAM_D / 2;
    order = 0;
    for (const z of ZS) parts.push({ pos: [0, yb, z], size: [9 + COL, BEAM_D, 0.24], color: C.concrete, stage: 2, order: order++ + f * 8 });
    for (const x of XS) parts.push({ pos: [x, yb, 0], size: [0.24, BEAM_D, 6 + COL], color: C.concrete, stage: 2, order: order++ + f * 8 });
    parts.push({ pos: [0, y0 + STOREY + 0.06, 0], size: [9 + 0.6, 0.14, 6 + 0.6], color: C.slab, stage: 3, order: f });
    // perimeter walls (between columns), with a door on the ground floor and windows
    order = 0;
    const h = STOREY - BEAM_D;
    const wy = y0 + h / 2;
    for (let i = 0; i < 3; i++) {
      const cx = (XS[i] + XS[i + 1]) / 2;
      parts.push({ pos: [cx, wy, -3], size: [3 - COL, h, WALL_T], color: C.brick, stage: 4, order: order++ + f * 10 });
      parts.push({ pos: [cx, wy, 3], size: [3 - COL, h, WALL_T], color: C.brick, stage: 4, order: order++ + f * 10 });
    }
    for (let j = 0; j < 2; j++) {
      const cz = (ZS[j] + ZS[j + 1]) / 2;
      parts.push({ pos: [-4.5, wy, cz], size: [WALL_T, h, 3 - COL], color: C.brick, stage: 4, order: order++ + f * 10 });
      parts.push({ pos: [4.5, wy, cz], size: [WALL_T, h, 3 - COL], color: C.brick, stage: 4, order: order++ + f * 10 });
    }
  }
  return parts;
}

function ease(t: number) { return t <= 0 ? 0 : t >= 1 ? 1 : 1 - Math.pow(1 - t, 3); }

function Building({ onStage }: { onStage?: (i: number) => void }) {
  const parts = useMemo(() => buildParts(), []);
  const meshes = useRef<Array<THREE.Mesh | null>>([]);
  const mats = useRef<Array<THREE.MeshStandardMaterial | null>>([]);
  const lastStage = useRef(-1);
  const group = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() % LOOP;
    const stage = Math.min(STAGES.length - 1, Math.floor(t / STAGE_SECONDS));
    if (stage !== lastStage.current) { lastStage.current = stage; onStage?.(stage); }
    const plasterK = ease((t - 5 * STAGE_SECONDS) / STAGE_SECONDS);
    parts.forEach((p, i) => {
      const m = meshes.current[i];
      if (!m) return;
      const maxOrder = Math.max(1, parts.filter(q => q.stage === p.stage).reduce((a, q) => Math.max(a, q.order), 0));
      const start = p.stage * STAGE_SECONDS + (p.order / maxOrder) * STAGE_SECONDS * 0.6;
      const k = ease((t - start) / (STAGE_SECONDS * 0.4));
      m.visible = k > 0.001;
      m.scale.set(1, Math.max(0.001, k), 1);
      m.position.y = p.pos[1] - (p.size[1] * (1 - k)) / 2 + (1 - k) * 0.6;
      const mat = mats.current[i];
      if (mat && (p.stage === 4 || p.stage === 1 || p.stage === 2)) {
        // plaster: the walls and the frame turn to one smooth finish
        const base = new THREE.Color(p.color);
        mat.color.copy(base.lerp(new THREE.Color(C.plaster), plasterK));
        mat.roughness = 0.85 - plasterK * 0.15;
      }
    });
    if (group.current) group.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.15) * 0.25;
  });

  return (
    <group ref={group}>
      {parts.map((p, i) => (
        <mesh key={i} ref={el => { meshes.current[i] = el; }} position={p.pos} castShadow receiveShadow visible={false}>
          <boxGeometry args={p.size} />
          <meshStandardMaterial ref={el => { mats.current[i] = el; }} color={p.color} roughness={0.85} metalness={0.05} />
        </mesh>
      ))}
      {/* ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.01, 0]} receiveShadow>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#0f172a" />
      </mesh>
      <gridHelper args={[40, 40, "#1e293b", "#1e293b"]} position={[0, -1, 0]} />
    </group>
  );
}

export default function BuildingAssembly3D({ onStage }: { onStage?: (i: number) => void }) {
  return (
    <Canvas shadows camera={{ position: [13, 9, 14], fov: 38 }} dpr={[1, 1.75]}>
      <color attach="background" args={["#0b1120"]} />
      <ambientLight intensity={0.55} />
      <hemisphereLight args={["#ffffff", "#334155", 0.5]} />
      <directionalLight position={[10, 16, 8]} intensity={1.6} castShadow shadow-mapSize={[1024, 1024]} />
      <group position={[0, -1.2, 0]}>
        <Building onStage={onStage} />
      </group>
      <ContactShadows position={[0, -2.2, 0]} opacity={0.35} scale={30} blur={2.5} far={6} />
      {/* rotate with the mouse; no zoom so the page scrolls normally */}
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.6} minPolarAngle={0.6} maxPolarAngle={1.35} />
    </Canvas>
  );
}
