"use client";

import React, { useLayoutEffect, useMemo, useRef } from 'react';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { LAYER_KINDS, type BarSpec, type BoxSpec, type Foundation3DModel } from '@/lib/foundation/geometry3d';
import type { BrickSpecification, CalculatorSettings, Wall } from '@/lib/brickCalculator';
import { SharedBrickWall } from './SharedBrickWall';

/**
 * Renders the detailed foundation & basement design (see lib/foundation/geometry3d.ts for the placement
 * rules). Y = 0 is the plinth level; everything is at or below it (the DPC is a thin strip on it) and lives in
 * its own group, so adding or removing it never moves any upper-floor element.
 */

const KIND_COLOR: Record<BoxSpec['kind'], string> = {
  pcc: '#94a3b8',
  footing: '#3b82f6',
  raft: '#2563eb',
  pedestal: '#64748b',
  pile_cap: '#8b5cf6',
  pile: '#a78bfa',
  wall: '#0ea5e9',
  base_slab: '#0369a1',
  fill: '#d9b36c',
  dpc: '#0891b2', // cyan, so it is not mistaken for the black base outline below (the black line is the lowest level, see bedOutline)
  floor: '#9ca3af',
  floor_finish: '#d6d3cb',
  first_beam: '#94a3b8',
  raised_wall: '#ea580c',
};
const BAR_COLOR: Record<BarSpec['kind'], string> = {
  mesh: '#00f0ff',
  dowel: '#f59e0b',
  pedestal_bar: '#fbbf24',
  tie: '#e2e8f0',
  wall_vertical: '#22d3ee',
  wall_horizontal: '#67e8f9',
  slab: '#00f0ff',
  beam_main: '#22d3ee',
  beam_stirrup: '#f59e0b',
};

interface Props {
  geometry: Foundation3DModel;
  showFoundation: boolean;
  showBasement: boolean;
  showRebar: boolean;
  showLabels: boolean;
  /** Excavation pit / soil stratum under the designed foundation */
  showSoilBed?: boolean;
  soilColor?: string;
  isConcreteSolid?: boolean;
  isGhosted?: boolean;
  /** Concrete finish of the footings (3D look only) */
  finish?: { kind: 'raw' | 'smooth' | 'painted'; colour?: string };
  /** Ground floor (concrete and cement finish): follows the Show Floor Slab switch of the viewer */
  showFloor?: boolean;
  /** Brick and joints of the project: the raised wall is drawn with real bricks, like the walls above (without them it is a plain box) */
  brickType?: BrickSpecification;
  settings?: CalculatorSettings;
}

/** One draw call for all bars of a kind. */

/** Rectangular frustum (sloped footing): base w × d at the bottom, top tw × td, centred, height h */
function FrustumGeometry({ base, top, height }: { base: [number, number]; top: [number, number]; height: number }) {
  const geom = React.useMemo(() => {
    const [w, d] = base, [tw, td] = top, h = height / 2;
    const v = [
      [-w / 2, -h, -d / 2], [w / 2, -h, -d / 2], [w / 2, -h, d / 2], [-w / 2, -h, d / 2],
      [-tw / 2, h, -td / 2], [tw / 2, h, -td / 2], [tw / 2, h, td / 2], [-tw / 2, h, td / 2],
    ];
    const faces = [[0, 2, 1], [0, 3, 2], [4, 5, 6], [4, 6, 7], [0, 1, 5], [0, 5, 4], [1, 2, 6], [1, 6, 5], [2, 3, 7], [2, 7, 6], [3, 0, 4], [3, 4, 7]];
    const pos: number[] = [];
    faces.forEach(f => f.forEach(i => pos.push(...v[i])));
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.computeVertexNormals();
    return g;
  }, [base, top, height]);
  return <primitive object={geom} attach="geometry" />;
}

/** Extruded plan outline (custom-shaped footing): outline (x, z) relative to the centre, height h centred on y = 0 */
function PrismGeometry({ outline, height }: { outline: Array<[number, number]>; height: number }) {
  const geom = React.useMemo(() => {
    const shape = new THREE.Shape(outline.map(([x, z]) => new THREE.Vector2(x, z)));
    const g = new THREE.ExtrudeGeometry(shape, { depth: height, bevelEnabled: false });
    g.rotateX(Math.PI / 2); // extrusion z -> -y, shape y -> z
    g.translate(0, height / 2, 0);
    g.computeVertexNormals();
    return g;
  }, [outline, height]);
  return <primitive object={geom} attach="geometry" />;
}

function InstancedBars({ bars, color }: { bars: BarSpec[]; color: string }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const geometry = useMemo(() => new THREE.CylinderGeometry(1, 1, 1, 8), []);
  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const up = new THREE.Vector3(0, 1, 0);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), pos = new THREE.Vector3(), scl = new THREE.Vector3(), dir = new THREE.Vector3();
    bars.forEach((b, i) => {
      dir.set(b.to[0] - b.from[0], b.to[1] - b.from[1], b.to[2] - b.from[2]);
      const len = dir.length() || 1e-6;
      pos.set((b.from[0] + b.to[0]) / 2, (b.from[1] + b.to[1]) / 2, (b.from[2] + b.to[2]) / 2);
      q.setFromUnitVectors(up, dir.normalize());
      scl.set(b.radiusM, len, b.radiusM);
      m.compose(pos, q, scl);
      mesh.setMatrixAt(i, m);
    });
    mesh.count = bars.length;
    mesh.instanceMatrix.needsUpdate = true;
  }, [bars]);
  if (bars.length === 0) return null;
  return (
    <instancedMesh ref={ref} args={[geometry, undefined, bars.length]} renderOrder={10} frustumCulled={false}>
      <meshStandardMaterial color={color} emissive="#0284c7" emissiveIntensity={0.5} metalness={0.9} roughness={0.25} />
    </instancedMesh>
  );
}

export function FoundationBasement3D({ geometry, showFoundation, showBasement, showRebar, showLabels, showSoilBed = false, soilColor = '#b45309', isConcreteSolid = false, isGhosted = false, finish, showFloor = true, brickType, settings }: Props) {
  const opacity = isGhosted ? 0.05 : (isConcreteSolid ? 1.0 : 0.35);
  const transparent = !isConcreteSolid;

  const visibleBoxes = useMemo(
    () => geometry.boxes.filter(b => (b.kind === 'floor' || b.kind === 'floor_finish') ? showFloor : (b.group === 'foundation' ? showFoundation : showBasement)),
    [geometry.boxes, showFoundation, showBasement, showFloor]
  );
  // the raised wall as courses of real bricks (same component as the upper walls), one wall per run, standing on the 1st ring beam
  const brickRuns = useMemo(() => {
    if (!brickType || !settings) return [];
    return visibleBoxes.filter(b => b.kind === 'raised_wall').map(b => {
      const alongX = b.size[0] >= b.size[2];
      const len = alongX ? b.size[0] : b.size[2], thick = alongX ? b.size[2] : b.size[0];
      const wall = {
        id: b.id, name: b.id, floorId: 'raised-wall', start: { x: 0, y: 0 }, end: { x: len, y: 0 },
        dimensions: { length: len, height: b.size[1], thickness: thick, unit: 'm', thicknessUnit: 'm' }, openings: [],
      } as unknown as Wall;
      return { id: b.id, wall, position: [b.center[0], b.center[1] - b.size[1] / 2, b.center[2]] as [number, number, number], rotationY: alongX ? 0 : Math.PI / 2 };
    });
  }, [visibleBoxes, brickType, settings]);
  const barsByKind = useMemo(() => {
    const map = new Map<BarSpec['kind'], BarSpec[]>();
    if (!showRebar) return map;
    for (const b of geometry.bars) {
      if (!(b.group === 'foundation' ? showFoundation : showBasement)) continue;
      const list = map.get(b.kind) ?? [];
      list.push(b);
      map.set(b.kind, list);
    }
    return map;
  }, [geometry.bars, showRebar, showFoundation, showBasement]);

  if (!showFoundation && !showBasement && !showSoilBed) return null;

  // soil pit: a thin stratum just below the lowest designed solid, 2 m beyond the building plan on every side
  // levels as in the section of a framed building: plinth level, ground level (G.L.), foundation bed level
  const lv = geometry.levels;
  const footprint = (() => {
    const f = geometry.boxes.find(b => b.id === 'plinth-fill') ?? geometry.boxes.find(b => b.kind === 'pcc');
    return f ? { cx: f.center[0], cz: f.center[2], w: f.size[0], d: f.size[2] } : null;
  })();
  const pit = (() => {
    const solids = geometry.boxes;
    if (!showSoilBed || solids.length === 0) return null;
    let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
    for (const b of solids) {
      x0 = Math.min(x0, b.center[0] - b.size[0] / 2); x1 = Math.max(x1, b.center[0] + b.size[0] / 2);
      z0 = Math.min(z0, b.center[2] - b.size[2] / 2); z1 = Math.max(z1, b.center[2] + b.size[2] / 2);
    }
    const m = 2;
    return { cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, w: x1 - x0 + 2 * m, d: z1 - z0 + 2 * m, y: geometry.minY - 0.04 };
  })();

  // black base outline: a box line at the lowest level (foundation bed), 0.15 m outside every designed solid; the footings, pedestals, 1st beam, raised wall,
  // plinth beam and the building all stand ABOVE it (3D picture only: no level or quantity changes)
  const bedOutline = (() => {
    const solids = geometry.boxes.filter(b => !LAYER_KINDS.includes(b.kind));
    if ((!showFoundation && !showBasement) || solids.length === 0) return null;
    let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
    for (const b of solids) {
      x0 = Math.min(x0, b.center[0] - b.size[0] / 2); x1 = Math.max(x1, b.center[0] + b.size[0] / 2);
      z0 = Math.min(z0, b.center[2] - b.size[2] / 2); z1 = Math.max(z1, b.center[2] + b.size[2] / 2);
    }
    const m = 0.15, w = 0.1, h = 0.05, y = geometry.minY + h / 2 + 0.002;
    x0 -= m; x1 += m; z0 -= m; z1 += m;
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
    return [
      { key: 'n', p: [cx, y, z0] as [number, number, number], s: [x1 - x0 + w, h, w] as [number, number, number] },
      { key: 's', p: [cx, y, z1] as [number, number, number], s: [x1 - x0 + w, h, w] as [number, number, number] },
      { key: 'w', p: [x0, y, cz] as [number, number, number], s: [w, h, z1 - z0 - w] as [number, number, number] },
      { key: 'e', p: [x1, y, cz] as [number, number, number], s: [w, h, z1 - z0 - w] as [number, number, number] },
    ];
  })();

  return (
    <group name="detailed-foundation-basement">
      {bedOutline && (
        <group name="base-outline">
          {bedOutline.map(e => (
            <mesh key={e.key} position={e.p}>
              <boxGeometry args={e.s} />
              <meshStandardMaterial color="#000000" roughness={0.6} metalness={0} />
            </mesh>
          ))}
        </group>
      )}
      {pit && (
        <mesh position={[pit.cx, pit.y, pit.cz]} receiveShadow>
          <boxGeometry args={[pit.w, 0.08, pit.d]} />
          <meshStandardMaterial color={soilColor} roughness={0.95} metalness={0} />
        </mesh>
      )}
      {showFoundation && footprint && lv.plinthHeightM > 0 && (
        <group name="ground-level">
          {/* G.L.: a thin, see-through ground surface 1.5 m beyond the plan, so the buried footing stays visible below it */}
          <mesh position={[footprint.cx, lv.glY, footprint.cz]}>
            <boxGeometry args={[footprint.w + 3, 0.02, footprint.d + 3]} />
            <meshStandardMaterial color={soilColor} transparent opacity={0.22} depthWrite={false} roughness={1} />
          </mesh>
          {showLabels && ([
            { y: lv.plinthY, text: 'Plinth level', c: 'text-sky-300 border-sky-500/60' },
            { y: lv.glY, text: 'G.L. (ground level)', c: 'text-emerald-300 border-emerald-500/60' },
            { y: lv.bedY, text: 'Foundation bed level', c: 'text-amber-300 border-amber-500/60' },
          ]).map(l => (
            <Html key={l.text} position={[footprint.cx - footprint.w / 2 - 0.2, l.y, footprint.cz + footprint.d / 2]} center zIndexRange={[30, 0]}>
              <div className={`px-1.5 py-0.5 rounded text-[9px] font-bold font-mono whitespace-nowrap border bg-slate-900/90 ${l.c}`}>{l.text} · {l.y === 0 ? '±0.00' : l.y.toFixed(2)} m</div>
            </Html>
          ))}
        </group>
      )}
      {!isGhosted && brickRuns.map(r => (
        <SharedBrickWall key={r.id} wall={r.wall} brickType={brickType!} settings={settings!} position={r.position} rotation={[0, r.rotationY, 0]} infillRecess={false} />
      ))}
      {visibleBoxes.filter(b => !(b.kind === 'raised_wall' && brickRuns.length > 0)).map(b => {
        const failed = b.status === 'FAIL';
        const layer = b.kind === 'fill' || b.kind === 'dpc';
        const floorLayer = b.kind === 'floor' || b.kind === 'floor_finish';
        const concreteKind = b.kind === 'footing' || b.kind === 'raft' || b.kind === 'pile_cap' || b.kind === 'pedestal';
        const color = failed ? '#ef4444' : (concreteKind && finish ? (finish.colour || (finish.kind === 'painted' ? '#cbd5e1' : KIND_COLOR[b.kind])) : KIND_COLOR[b.kind]);
        const roughness = concreteKind && finish ? (finish.kind === 'raw' ? 0.85 : finish.kind === 'smooth' ? 0.35 : 0.6) : 0.6;
        return (
          <mesh key={b.id} position={b.center} castShadow={b.kind !== 'pcc'} receiveShadow>
            {b.shape === 'cylinder'
              ? <cylinderGeometry args={[b.size[0] / 2, b.size[0] / 2, b.size[1], 16]} />
              : b.shape === 'prism' && b.outline
                ? <PrismGeometry outline={b.outline} height={b.size[1]} />
              : b.shape === 'frustum' && b.topSize
                ? <FrustumGeometry base={[b.size[0], b.size[2]]} top={b.topSize} height={b.size[1]} />
                : <boxGeometry args={b.size} />}
            {floorLayer
              ? <meshStandardMaterial color={color} roughness={b.kind === 'floor_finish' ? 0.8 : 0.9} metalness={0} transparent={!isConcreteSolid} opacity={isGhosted ? 0.05 : (b.kind === 'floor_finish' ? 0.92 : 0.6)} depthWrite={isConcreteSolid || b.kind === 'floor_finish'} polygonOffset polygonOffsetFactor={2} polygonOffsetUnits={2} />
              : layer
              ? <meshStandardMaterial color={color} roughness={0.95} metalness={0} transparent opacity={b.kind === 'fill' ? 0.3 : 1} depthWrite={b.kind === 'dpc'} />
              : <meshStandardMaterial color={color} roughness={roughness} metalness={0.05} transparent={transparent} opacity={opacity} depthWrite={isConcreteSolid} />}
          </mesh>
        );
      })}

      {[...barsByKind.entries()].map(([kind, list]) => (
        <InstancedBars key={kind} bars={list} color={BAR_COLOR[kind]} />
      ))}

      {showLabels && visibleBoxes.filter(b => b.label && (b.kind === 'footing' || b.kind === 'raft' || b.kind === 'base_slab' || b.kind === 'pile_cap' || b.kind === 'fill' || (b.kind === 'wall' && b.id.endsWith('-N')))).map(b => (
        <Html key={`lbl-${b.id}`} position={[b.center[0], b.center[1] + b.size[1] / 2 + 0.1, b.center[2]]} center zIndexRange={[30, 0]}>
          <div className={`px-1.5 py-0.5 rounded text-[9px] font-bold font-mono whitespace-nowrap border ${b.status === 'FAIL' ? 'bg-red-900/90 text-red-100 border-red-400' : b.status === 'PASS' ? 'bg-emerald-900/90 text-emerald-100 border-emerald-500' : 'bg-slate-900/90 text-amber-300 border-amber-500/60'}`}>
            {b.label} · {b.status.replace('_', ' ')}
          </div>
        </Html>
      ))}
    </group>
  );
}
