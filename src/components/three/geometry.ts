import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

/* ------------------------------------------------------------------ */
/* Colour helpers                                                      */
/* ------------------------------------------------------------------ */

/** Parses a CSS colour safely, falling back when the input is missing/invalid. */
export function parseColor(input: string | undefined | null, fallback: string): THREE.Color {
  const c = new THREE.Color();
  if (input) {
    try {
      c.set(input);
      if (Number.isFinite(c.r) && Number.isFinite(c.g) && Number.isFinite(c.b)) return c;
    } catch {
      /* fall through to fallback */
    }
  }
  c.set(fallback);
  return c;
}

export function hexOf(color: THREE.Color): string {
  return `#${color.getHexString()}`;
}

export function mixColor(a: THREE.Color, b: THREE.Color, t: number): THREE.Color {
  return a.clone().lerp(b, t);
}

export function lighten(color: THREE.Color, t: number): THREE.Color {
  return color.clone().lerp(new THREE.Color(0xffffff), t);
}

export function darken(color: THREE.Color, t: number): THREE.Color {
  return color.clone().lerp(new THREE.Color(0x000000), t);
}

/* ------------------------------------------------------------------ */
/* Shared material factories                                           */
/* ------------------------------------------------------------------ */

export type Mat = THREE.MeshStandardMaterial | THREE.MeshPhysicalMaterial;

export function metalMat(color: THREE.ColorRepresentation, roughness = 0.26, envIntensity = 1.2): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: color instanceof THREE.Color ? color : new THREE.Color(color),
    metalness: 1,
    roughness,
    envMapIntensity: envIntensity,
  });
}

export function plasticMat(
  color: THREE.ColorRepresentation,
  roughness = 0.5,
  clearcoat = 0.35,
  clearcoatRoughness = 0.35,
): THREE.MeshPhysicalMaterial {
  return new THREE.MeshPhysicalMaterial({
    color: color instanceof THREE.Color ? color : new THREE.Color(color),
    metalness: 0.04,
    roughness,
    clearcoat,
    clearcoatRoughness,
    envMapIntensity: 0.95,
  });
}

export function glossMat(color: THREE.ColorRepresentation, roughness = 0.16, clearcoat = 1): THREE.MeshPhysicalMaterial {
  return new THREE.MeshPhysicalMaterial({
    color: color instanceof THREE.Color ? color : new THREE.Color(color),
    metalness: 0.02,
    roughness,
    clearcoat,
    clearcoatRoughness: Math.max(0.03, roughness * 0.6),
    envMapIntensity: 1.05,
  });
}

export function matteMat(color: THREE.ColorRepresentation, roughness = 0.72): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: color instanceof THREE.Color ? color : new THREE.Color(color),
    metalness: 0.04,
    roughness,
  });
}

export const METAL_TIN = 0xd7dce2;
export const METAL_GOLD = 0xe2b254;

/* ------------------------------------------------------------------ */
/* Wire / lead helpers                                                 */
/* ------------------------------------------------------------------ */

interface SampledCurveOptions {
  bend?: number;
  samplesPerBend?: number;
}

/**
 * Rounds the interior corners of a polyline with quadratic Bezier arcs, then
 * returns a Catmull-Rom curve through densely sampled points. Works for straight
 * two-point leads as well as bent leads with kinks.
 */
export function roundedPathCurve(points: THREE.Vector3[], opts: SampledCurveOptions = {}): THREE.CatmullRomCurve3 {
  const bend = opts.bend ?? 0.12;
  const per = opts.samplesPerBend ?? 8;
  if (points.length <= 2) {
    return new THREE.CatmullRomCurve3(points.map((p) => p.clone()), false, 'centripetal', 0.5);
  }
  const sampled: THREE.Vector3[] = [points[0].clone()];
  for (let i = 1; i < points.length - 1; i++) {
    const prev = points[i - 1];
    const corner = points[i];
    const next = points[i + 1];
    const dIn = corner.clone().sub(prev);
    const dOut = next.clone().sub(corner);
    const lenIn = dIn.length();
    const lenOut = dOut.length();
    if (lenIn < 1e-6 || lenOut < 1e-6) continue;
    dIn.divideScalar(lenIn);
    dOut.divideScalar(lenOut);
    const r = Math.min(bend, lenIn * 0.45, lenOut * 0.45);
    const p1 = corner.clone().addScaledVector(dIn, -r);
    const p2 = corner.clone().addScaledVector(dOut, r);
    sampled.push(p1);
    const bez = new THREE.QuadraticBezierCurve3(p1, corner.clone(), p2);
    for (let k = 1; k <= per; k++) sampled.push(bez.getPoint(k / per));
  }
  sampled.push(points[points.length - 1].clone());
  return new THREE.CatmullRomCurve3(sampled, false, 'centripetal', 0.5);
}

export interface LeadOptions {
  radius?: number;
  bend?: number;
  radialSegments?: number;
  tubularSegments?: number;
  capStart?: boolean;
  capEnd?: boolean;
}

/** Builds a single merged geometry for a wire lead with optional rounded end caps. */
export function leadGeometry(points: THREE.Vector3[], opts: LeadOptions = {}): THREE.BufferGeometry {
  const radius = opts.radius ?? 0.045;
  const curve = roundedPathCurve(points, { bend: opts.bend ?? 0.12 });
  const length = curve.getLength();
  const tubularSegments = opts.tubularSegments ?? THREE.MathUtils.clamp(Math.round(length * 26), 12, 96);
  const parts: THREE.BufferGeometry[] = [
    new THREE.TubeGeometry(curve, tubularSegments, radius, opts.radialSegments ?? 10, false),
  ];
  if (opts.capStart) {
    const s = new THREE.SphereGeometry(radius * 1.02, 10, 8);
    s.translate(points[0].x, points[0].y, points[0].z);
    parts.push(s);
  }
  if (opts.capEnd) {
    const e = new THREE.SphereGeometry(radius * 1.02, 10, 8);
    const end = points[points.length - 1];
    e.translate(end.x, end.y, end.z);
    parts.push(e);
  }
  const merged = parts.length > 1 ? mergeGeometries(parts, false) : null;
  if (merged) {
    for (const p of parts) p.dispose();
    return merged;
  }
  return parts[0];
}

export function v3(x: number, y: number, z = 0): THREE.Vector3 {
  return new THREE.Vector3(x, y, z);
}

/* ------------------------------------------------------------------ */
/* 2D shapes & extrusion                                               */
/* ------------------------------------------------------------------ */

export function roundedRectShape(x: number, y: number, w: number, h: number, r: number): THREE.Shape {
  const s = new THREE.Shape();
  const rr = Math.max(0, Math.min(r, w / 2, h / 2));
  if (rr <= 0.0001) {
    s.moveTo(x, y);
    s.lineTo(x + w, y);
    s.lineTo(x + w, y + h);
    s.lineTo(x, y + h);
    s.closePath();
    return s;
  }
  s.moveTo(x + rr, y);
  s.lineTo(x + w - rr, y);
  s.absarc(x + w - rr, y + rr, rr, -Math.PI / 2, 0, false);
  s.lineTo(x + w, y + h - rr);
  s.absarc(x + w - rr, y + h - rr, rr, 0, Math.PI / 2, false);
  s.lineTo(x + rr, y + h);
  s.absarc(x + rr, y + h - rr, rr, Math.PI / 2, Math.PI, false);
  s.lineTo(x, y + rr);
  s.absarc(x + rr, y + rr, rr, Math.PI, Math.PI * 1.5, false);
  s.closePath();
  return s;
}

export function roundedRectHole(x: number, y: number, w: number, h: number, r: number): THREE.Path {
  const p = new THREE.Path();
  const rr = Math.max(0, Math.min(r, w / 2, h / 2));
  p.moveTo(x + rr, y);
  p.lineTo(x + w - rr, y);
  p.absarc(x + w - rr, y + rr, rr, -Math.PI / 2, 0, false);
  p.lineTo(x + w, y + h - rr);
  p.absarc(x + w - rr, y + h - rr, rr, 0, Math.PI / 2, false);
  p.lineTo(x + rr, y + h);
  p.absarc(x + rr, y + h - rr, rr, Math.PI / 2, Math.PI, false);
  p.lineTo(x, y + rr);
  p.absarc(x + rr, y + rr, rr, Math.PI, Math.PI * 1.5, false);
  p.closePath();
  return p;
}

export function circleHole(cx: number, cy: number, r: number): THREE.Path {
  const p = new THREE.Path();
  p.absarc(cx, cy, r, 0, Math.PI * 2, true);
  p.closePath();
  return p;
}

export interface ExtrudeOpts {
  bevelThickness?: number;
  bevelSize?: number;
  bevelSegments?: number;
  curveSegments?: number;
}

/**
 * Extrudes a 2D shape (defined in XY, with +Y mapping to world −Z) upward along
 * world +Y, centred vertically at y = 0. Shape +X → world +X, shape +Y → world
 * −Z, so shapes drawn as a "top view" read naturally from above with −Z at the
 * top of the drawing.
 */
export function extrudeTopShape(shape: THREE.Shape, height: number, opts: ExtrudeOpts = {}): THREE.ExtrudeGeometry {
  const bevelT = Math.min(opts.bevelThickness ?? 0, height * 0.3);
  const bevelS = opts.bevelSize ?? bevelT;
  const depth = Math.max(0.001, height - 2 * bevelT);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    steps: 1,
    bevelEnabled: bevelT > 0,
    bevelThickness: bevelT,
    bevelSize: bevelS,
    bevelSegments: opts.bevelSegments ?? 3,
    curveSegments: opts.curveSegments ?? 20,
  });
  geo.rotateX(-Math.PI / 2);
  // Extrusion now spans y ∈ [-bevelT, height - bevelT]
  geo.translate(0, -(height / 2 - bevelT), 0);
  geo.computeVertexNormals();
  return geo;
}

/** Seven-segment style bar with pointed ends, optionally slanted for an italic look. */
export function segmentShape(length: number, thickness: number, slant = 0): THREE.Shape {
  const h = length / 2;
  const t = thickness / 2;
  const tip = Math.min(thickness * 0.55, length * 0.22);
  const pts: [number, number][] = [
    [-h, 0],
    [-h + tip, t],
    [h - tip, t],
    [h, 0],
    [h - tip, -t],
    [-h + tip, -t],
  ];
  const s = new THREE.Shape();
  pts.forEach(([x, y], i) => {
    const xs = x + slant * y;
    if (i === 0) s.moveTo(xs, y);
    else s.lineTo(xs, y);
  });
  s.closePath();
  return s;
}

export function centroid(points: THREE.Vector3[]): THREE.Vector3 {
  const c = new THREE.Vector3();
  for (const p of points) c.add(p);
  if (points.length) c.divideScalar(points.length);
  return c;
}
