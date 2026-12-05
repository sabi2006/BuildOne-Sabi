// -------------------------------------------------------------
// PLINTH BEAM STRIPS OVER THE GROUND FLOOR
//
// The ground floor (concrete + cement finish) is laid between the plinth beams, never over them, so the plan area of the beams that
// lie inside the floor is taken out of the floor quantities. Pure geometry, in metres, in the plan frame (x along the length, y along
// the width, origin at a building corner), the same frame as the 3D scene (scene Z = -plan y).
// -------------------------------------------------------------

export interface PlanPoint { x: number; y: number }
/** A beam as its centre line (between the pillar centres) and its width */
export interface PlanBeam { start: PlanPoint; end: PlanPoint; widthM: number }
export interface PlanRect { x0: number; y0: number; x1: number; y1: number }

const EPS = 1e-6;

/** Length of the segment a→b that lies inside the rectangle (Liang-Barsky) */
function clippedLength(a: PlanPoint, b: PlanPoint, r: PlanRect): number {
  const dx = b.x - a.x, dy = b.y - a.y;
  let t0 = 0, t1 = 1;
  const clip = (p: number, q: number) => {
    if (Math.abs(p) < EPS) return q >= 0;
    const t = q / p;
    if (p < 0) { if (t > t1) return false; if (t > t0) t0 = t; }
    else { if (t < t0) return false; if (t < t1) t1 = t; }
    return true;
  };
  if (!clip(-dx, a.x - r.x0) || !clip(dx, r.x1 - a.x) || !clip(-dy, a.y - r.y0) || !clip(dy, r.y1 - a.y)) return 0;
  return Math.max(0, t1 - t0) * Math.hypot(dx, dy);
}

/** Area of the union of axis-aligned rectangles (coordinate compression: exact, crossings are counted once) */
function unionArea(rects: PlanRect[]): number {
  if (rects.length === 0) return 0;
  const xs = Array.from(new Set(rects.flatMap(r => [r.x0, r.x1]))).sort((a, b) => a - b);
  let area = 0;
  for (let i = 0; i + 1 < xs.length; i++) {
    const xa = xs[i], xb = xs[i + 1];
    const spans = rects.filter(r => r.x0 <= xa + EPS && r.x1 >= xb - EPS).map(r => [r.y0, r.y1] as const).sort((p, q) => p[0] - q[0]);
    let covered = 0, curEnd = -Infinity;
    for (const [s, e] of spans) {
      if (e <= curEnd) continue;
      covered += e - Math.max(s, curEnd);
      curEnd = e;
    }
    area += covered * (xb - xa);
  }
  return area;
}

/**
 * Plan area of the beam strips inside `rect`. Each beam runs from pillar centre to pillar centre and goes half its width into the pillar at both
 * ends (as drawn in 3D), so a frame of beams joined at pillars leaves no gaps. Straight (axis-aligned) beams are merged exactly, so a crossing
 * is counted once. A skewed beam (a user-drawn one) adds its clipped length × width without merging with the others: a negligible approximation.
 */
export function beamStripsAreaInRect(beams: PlanBeam[], rect: PlanRect): number {
  const rects: PlanRect[] = [];
  let skew = 0;
  for (const b of beams) {
    const w = b.widthM;
    if (!(w > 0)) continue;
    const dx = b.end.x - b.start.x, dy = b.end.y - b.start.y;
    const len = Math.hypot(dx, dy);
    if (len < 1e-3) continue;
    const h = w / 2;
    if (Math.abs(dy) < 1e-3) {
      const y = (b.start.y + b.end.y) / 2;
      rects.push({ x0: Math.min(b.start.x, b.end.x) - h, x1: Math.max(b.start.x, b.end.x) + h, y0: y - h, y1: y + h });
    } else if (Math.abs(dx) < 1e-3) {
      const x = (b.start.x + b.end.x) / 2;
      rects.push({ x0: x - h, x1: x + h, y0: Math.min(b.start.y, b.end.y) - h, y1: Math.max(b.start.y, b.end.y) + h });
    } else {
      const ux = dx / len, uy = dy / len;
      skew += clippedLength({ x: b.start.x - ux * h, y: b.start.y - uy * h }, { x: b.end.x + ux * h, y: b.end.y + uy * h }, rect) * w;
    }
  }
  const clipped = rects
    .map(r => ({ x0: Math.max(r.x0, rect.x0), x1: Math.min(r.x1, rect.x1), y0: Math.max(r.y0, rect.y0), y1: Math.min(r.y1, rect.y1) }))
    .filter(r => r.x1 > r.x0 && r.y1 > r.y0);
  return unionArea(clipped) + skew;
}
