import { beamStripsAreaInRect } from './floorBeams';

/** Area of the plinth beam strips inside the floor rectangle: hand-derived cases */
const rect = { x0: 0, y0: 0, x1: 10, y1: 8 };
const beam = (sx: number, sy: number, ex: number, ey: number, w = 0.2) => ({ start: { x: sx, y: sy }, end: { x: ex, y: ey }, widthM: w });

describe('beamStripsAreaInRect', () => {
  it('one straight beam = (length + width) × width: it goes half its width into the pillar at both ends', () => {
    expect(beamStripsAreaInRect([beam(2, 4, 8, 4)], rect)).toBeCloseTo((6 + 0.2) * 0.2, 6);
  });
  it('a crossing is counted once', () => {
    const a = beam(1, 4, 9, 4), b = beam(5, 1, 5, 7);
    expect(beamStripsAreaInRect([a, b], rect)).toBeCloseTo((8.2 * 0.2) + (6.2 * 0.2) - 0.2 * 0.2, 6);
  });
  it('a rectangular frame joined at its pillars = outer rectangle − inner rectangle', () => {
    const f = [beam(2, 2, 8, 2), beam(8, 2, 8, 6), beam(8, 6, 2, 6), beam(2, 6, 2, 2)];
    expect(beamStripsAreaInRect(f, rect)).toBeCloseTo(6.2 * 4.2 - 5.8 * 3.8, 6);
  });
  it('two beams lying on each other are counted once', () => {
    expect(beamStripsAreaInRect([beam(2, 4, 8, 4), beam(2, 4, 8, 4)], rect)).toBeCloseTo(6.2 * 0.2, 6);
  });
  it('only the part inside the floor counts: a beam on the edge loses the half that lies outside', () => {
    expect(beamStripsAreaInRect([beam(0, 0, 10, 0)], rect)).toBeCloseTo(10 * 0.1, 6); // half of 0.2 inside, ends clipped at x = 0 and 10
  });
  it('a beam fully outside, a zero width beam and a zero length beam add nothing', () => {
    expect(beamStripsAreaInRect([beam(20, 4, 30, 4), beam(2, 4, 8, 4, 0), beam(3, 3, 3, 3)], rect)).toBe(0);
  });
  it('a skewed beam adds its length × width (a 3-4-5 beam, 5 m long)', () => {
    const area = beamStripsAreaInRect([beam(2, 2, 5, 6)], rect);
    expect(area).toBeCloseTo((5 + 0.2) * 0.2, 6);
  });
  it('no beams = 0', () => {
    expect(beamStripsAreaInRect([], rect)).toBe(0);
  });
});
