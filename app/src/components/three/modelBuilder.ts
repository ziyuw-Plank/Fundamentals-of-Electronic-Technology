import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import type { Model3D } from '../../types';
import type { PinPlan } from './pinPlan';
import {
  METAL_GOLD,
  METAL_TIN,
  circleHole,
  darken,
  extrudeTopShape,
  hexOf,
  glossMat,
  leadGeometry,
  lighten,
  matteMat,
  metalMat,
  mixColor,
  parseColor,
  plasticMat,
  roundedRectShape,
  segmentShape,
  v3,
} from './geometry';
import {
  FONT_MONO,
  FONT_SANS,
  isLightColor,
  makeBrushedTexture,
  makeCanTopTexture,
  makeDipLabelTexture,
  makeGlowTexture,
  makeModuleTexture,
  makeSleeveTexture,
  makeTextDecalTexture,
  type TexOptions,
} from './textures';

/* ------------------------------------------------------------------ */
/* Public types                                                        */
/* ------------------------------------------------------------------ */

export interface BuiltPin {
  index: number;
  anchor: THREE.Vector3;
  setLevel(level: 0 | 1 | 2): void;
}

export interface BuiltModel {
  group: THREE.Group;
  pins: BuiltPin[];
  hitMeshes: THREE.Mesh[];
  cameraDir: THREE.Vector3;
  floorY: number;
  fitScale: number;
  animate?: (time: number, reducedMotion: boolean) => void;
  dispose(): void;
}

interface BuilderResult {
  cameraDir: THREE.Vector3;
  floorY: number;
  fitScale?: number;
  animate?: (time: number, reducedMotion: boolean) => void;
}

/* ------------------------------------------------------------------ */
/* Build context, pin rigs, disposal                                   */
/* ------------------------------------------------------------------ */

function disposeTree(root: THREE.Object3D, extra: { dispose(): void }[]): void {
  const geos = new Set<THREE.BufferGeometry>();
  const mats = new Set<THREE.Material>();
  const texs = new Set<THREE.Texture>();
  root.traverse((obj) => {
    const rec = obj as unknown as { geometry?: THREE.BufferGeometry; material?: THREE.Material | THREE.Material[] };
    if (rec.geometry) geos.add(rec.geometry);
    const m = rec.material;
    if (Array.isArray(m)) m.forEach((x) => mats.add(x));
    else if (m) mats.add(m);
  });
  mats.forEach((mat) => {
    const rec = mat as unknown as Record<string, unknown>;
    for (const key of Object.keys(rec)) {
      const val = rec[key];
      if (val && typeof val === 'object' && (val as THREE.Texture).isTexture) {
        texs.add(val as THREE.Texture);
      }
    }
    mat.dispose();
  });
  texs.forEach((t) => t.dispose());
  geos.forEach((g) => g.dispose());
  for (const e of extra) {
    try {
      e.dispose();
    } catch {
      /* ignore double dispose */
    }
  }
}

class PinRig implements BuiltPin {
  index: number;
  anchor: THREE.Vector3;
  private targets: { mesh: THREE.Mesh; base: THREE.Material }[] = [];
  private glow: THREE.Sprite;
  private baseGlowScale: number;
  private level: 0 | 1 | 2 | -1 = -1;

  constructor(
    private ctx: BuildCtx,
    index: number,
    anchor: THREE.Vector3,
    glowPos: THREE.Vector3,
    glowScale: number,
  ) {
    this.index = index;
    this.anchor = anchor.clone();
    this.baseGlowScale = glowScale;
    const mat = new THREE.SpriteMaterial({
      map: ctx.glowTexture,
      color: 0xff7d42,
      blending: THREE.AdditiveBlending,
      transparent: true,
      depthWrite: false,
      opacity: 0,
    });
    ctx.track(mat);
    this.glow = new THREE.Sprite(mat);
    this.glow.position.copy(glowPos);
    this.glow.scale.setScalar(glowScale);
    this.glow.visible = false;
    this.glow.renderOrder = 5;
    ctx.group.add(this.glow);
  }

  add(...meshes: THREE.Mesh[]): this {
    for (const mesh of meshes) {
      this.targets.push({ mesh, base: mesh.material as THREE.Material });
    }
    return this;
  }

  setLevel(level: 0 | 1 | 2): void {
    if (this.level === level) return;
    this.level = level;
    for (const t of this.targets) {
      t.mesh.material = level === 0 ? t.base : this.ctx.highlight(t.base, level);
    }
    const on = level > 0;
    this.glow.visible = on;
    const sm = this.glow.material as THREE.SpriteMaterial;
    sm.opacity = level === 2 ? 0.82 : 0.46;
    this.glow.scale.setScalar(this.baseGlowScale * (level === 2 ? 1.45 : 1));
  }
}

class BuildCtx {
  group = new THREE.Group();
  pins: BuiltPin[] = [];
  hitMeshes: THREE.Mesh[] = [];
  glowTexture: THREE.CanvasTexture;
  hitMaterial: THREE.MeshBasicMaterial;
  extra: { dispose(): void }[] = [];
  anisotropy: number;
  private hlCache = new Map<THREE.Material, [THREE.Material, THREE.Material]>();

  constructor(anisotropy: number) {
    this.anisotropy = anisotropy;
    this.glowTexture = makeGlowTexture();
    this.hitMaterial = new THREE.MeshBasicMaterial({ visible: false });
    this.track(this.glowTexture);
    this.track(this.hitMaterial);
  }

  track<T extends { dispose(): void }>(x: T): T {
    this.extra.push(x);
    return x;
  }

  texOpts(): TexOptions {
    return { anisotropy: this.anisotropy };
  }

  addPin(anchor: THREE.Vector3, glowPos: THREE.Vector3, glowScale = 0.66): PinRig {
    const rig = new PinRig(this, this.pins.length, anchor, glowPos, glowScale);
    this.pins.push(rig);
    return rig;
  }

  addHit(pinIndex: number, geometry: THREE.BufferGeometry, x: number, y: number, z: number): void {
    const mesh = new THREE.Mesh(geometry, this.hitMaterial);
    mesh.position.set(x, y, z);
    mesh.userData.pin = pinIndex;
    this.group.add(mesh);
    this.hitMeshes.push(mesh);
  }

  private makeHl(base: THREE.Material, level: 1 | 2): THREE.Material {
    const m = base.clone() as THREE.MeshStandardMaterial;
    if (m.emissive) {
      m.color = m.color.clone().lerp(new THREE.Color('#ff9257'), level === 2 ? 0.55 : 0.38);
      m.emissive = new THREE.Color(level === 2 ? '#ff6224' : '#ff7c3d');
      m.emissiveIntensity = level === 2 ? 2.3 : 1.15;
      m.roughness = Math.min(1, Math.max(0.16, (m.roughness ?? 0.4) - 0.1));
    }
    m.needsUpdate = true;
    return m;
  }

  highlight(base: THREE.Material, level: 1 | 2): THREE.Material {
    let pair = this.hlCache.get(base);
    if (!pair) {
      pair = [this.makeHl(base, 1), this.makeHl(base, 2)];
      this.track(pair[0]);
      this.track(pair[1]);
      this.hlCache.set(base, pair);
    }
    return pair[level - 1];
  }

  dispose(): void {
    disposeTree(this.group, this.extra);
  }
}

/* ------------------------------------------------------------------ */
/* Small helpers                                                       */
/* ------------------------------------------------------------------ */

interface AddOpts {
  pos?: [number, number, number];
  rot?: [number, number, number];
  cast?: boolean;
  receive?: boolean;
}

function add(
  parent: THREE.Object3D,
  geo: THREE.BufferGeometry,
  mat: THREE.Material | THREE.Material[],
  o: AddOpts = {},
): THREE.Mesh {
  const m = new THREE.Mesh(geo, mat);
  if (o.pos) m.position.set(o.pos[0], o.pos[1], o.pos[2]);
  if (o.rot) m.rotation.set(o.rot[0], o.rot[1], o.rot[2]);
  m.castShadow = o.cast ?? true;
  m.receiveShadow = o.receive ?? true;
  parent.add(m);
  return m;
}

function decalMaterial(
  tex: THREE.Texture,
  extra: Partial<THREE.MeshStandardMaterialParameters> = {},
): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    map: tex,
    transparent: true,
    depthWrite: false,
    roughness: 0.62,
    metalness: 0.0,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
    ...extra,
  });
}

/** Horizontal plane decal (facing +Y). Texture top faces −Z. */
function topDecal(
  parent: THREE.Object3D,
  w: number,
  d: number,
  tex: THREE.Texture,
  x: number,
  y: number,
  z: number,
): THREE.Mesh {
  const geo = new THREE.PlaneGeometry(w, d);
  geo.rotateX(-Math.PI / 2);
  const m = new THREE.Mesh(geo, decalMaterial(tex));
  m.position.set(x, y, z);
  m.renderOrder = 1;
  parent.add(m);
  return m;
}

/** Front plane decal (facing +Z). */
function frontDecal(
  parent: THREE.Object3D,
  w: number,
  h: number,
  tex: THREE.Texture,
  x: number,
  y: number,
  z: number,
): THREE.Mesh {
  const geo = new THREE.PlaneGeometry(w, h);
  const m = new THREE.Mesh(geo, decalMaterial(tex));
  m.position.set(x, y, z);
  m.renderOrder = 1;
  parent.add(m);
  return m;
}

function latheX(profile: [number, number][], segments = 56): THREE.LatheGeometry {
  const pts = profile.map(([r, y]) => new THREE.Vector2(Math.max(r, 0.0001), y));
  const geo = new THREE.LatheGeometry(pts, segments);
  geo.rotateZ(-Math.PI / 2);
  geo.computeVertexNormals();
  return geo;
}

function glowSprite(
  parent: THREE.Object3D,
  tex: THREE.Texture,
  color: string,
  x: number,
  y: number,
  z: number,
  sx: number,
  sy: number,
  opacity: number,
  depthTest = true,
): THREE.Sprite {
  const mat = new THREE.SpriteMaterial({
    map: tex,
    color,
    blending: THREE.AdditiveBlending,
    transparent: true,
    depthWrite: false,
    depthTest,
    opacity,
  });
  const sprite = new THREE.Sprite(mat);
  sprite.position.set(x, y, z);
  sprite.scale.set(sx, sy, 1);
  sprite.renderOrder = 6;
  parent.add(sprite);
  return sprite;
}

/** DIP-style formed leg (shared by DIP ICs and the 7-segment display). */
function formedLegGeometry(shoulder: number, drop: number, width: number): THREE.ExtrudeGeometry {
  const s = new THREE.Shape();
  s.moveTo(-0.07, 0.052);
  s.lineTo(shoulder, 0.052);
  s.quadraticCurveTo(shoulder + 0.036, 0.052, shoulder + 0.04, 0.012);
  s.lineTo(shoulder + 0.04, -drop);
  s.lineTo(shoulder - 0.012, -drop);
  s.lineTo(shoulder - 0.012, -0.092);
  s.quadraticCurveTo(shoulder - 0.012, -0.04, shoulder - 0.06, -0.03);
  s.lineTo(-0.07, -0.012);
  s.closePath();
  const depth = width - 0.016;
  const geo = new THREE.ExtrudeGeometry(s, {
    depth,
    steps: 1,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.008,
    bevelSegments: 2,
    curveSegments: 8,
  });
  geo.translate(0, 0, -depth / 2);
  return geo;
}

/* ------------------------------------------------------------------ */
/* 1 · Axial resistor                                                  */
/* ------------------------------------------------------------------ */

const BAND_COLOR: Record<string, string> = {
  black: '#1c1c20',
  brown: '#6f4423',
  red: '#c8372c',
  orange: '#ea7a1e',
  yellow: '#f2c531',
  green: '#2f8a4a',
  blue: '#2a62b5',
  violet: '#7d4bb0',
  gray: '#8c9097',
  white: '#f2efe6',
  gold: '#d4a343',
  silver: '#c4c8cd',
};
const DIGIT_COLOR = ['black', 'brown', 'red', 'orange', 'yellow', 'green', 'blue', 'violet', 'gray', 'white'];

function unitMul(unit: string | undefined): number {
  if (!unit) return 1;
  switch (unit.toLowerCase()) {
    case 'k':
      return 1e3;
    case 'm':
      return 1e6;
    case 'g':
      return 1e9;
    default:
      return 1;
  }
}

function parseResistance(label: string): number | null {
  const s = label.replace(/,/g, '.');
  const r47 = s.match(/(\d+)\s*([kKmGrR])\s*(\d+)/);
  if (r47) {
    const whole = parseInt(r47[1], 10);
    const frac = parseFloat(`0.${r47[3]}`);
    return (whole + frac) * unitMul(r47[2]);
  }
  const re = /(\d+(?:\.\d+)?)\s*([kKmGrR])?/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(s)) !== null) {
    const before = s.slice(Math.max(0, m.index - 2), m.index);
    if (/[±]/.test(before)) continue;
    if (m[2] === undefined && m[1].length === 1 && /^\s*[%VvAaWw]/.test(s.slice(m.index + m[0].length))) continue;
    const num = parseFloat(m[1]);
    if (Number.isFinite(num)) return num * unitMul(m[2]);
  }
  return null;
}

function decodeResistorBands(label: string): { colors: string[]; metallic: boolean[] } {
  const value = parseResistance(label) ?? 10000;
  let exp = Math.floor(Math.log10(Math.max(value, 1e-12))) - 1;
  let mant = Math.round(value / Math.pow(10, exp));
  if (mant >= 100) {
    mant = Math.round(mant / 10);
    exp += 1;
  }
  if (mant < 10) {
    mant *= 10;
    exp -= 1;
  }
  exp = Math.max(-2, Math.min(9, exp));
  const d1 = Math.floor(mant / 10) % 10;
  const d2 = mant % 10;
  const multColor = exp === -2 ? 'silver' : exp === -1 ? 'gold' : DIGIT_COLOR[Math.min(9, Math.max(0, exp))];
  const tolMatch = label.match(/±\s*(\d+(?:\.\d+)?)\s*%/);
  const tol = tolMatch ? parseFloat(tolMatch[1]) : 5;
  const tolColor = tol === 1 ? 'brown' : tol === 2 ? 'red' : tol === 0.5 ? 'green' : tol === 10 ? 'silver' : 'gold';
  return {
    colors: [DIGIT_COLOR[d1], DIGIT_COLOR[d2], multColor, tolColor].map((n) => BAND_COLOR[n] ?? '#888888'),
    metallic: [false, false, exp < 0 || multColor === 'silver' || multColor === 'gold', tolColor === 'gold' || tolColor === 'silver'],
  };
}

function buildAxial(ctx: BuildCtx, model: Model3D): BuilderResult {
  const body = parseColor(model.bodyColor, '#d9c39a');
  const accent = parseColor(model.accent, '#ee5b2b');
  const capColor = mixColor(body, accent, 0.14);
  const bodyMat = plasticMat(body, 0.5, 0.28, 0.5);
  const capMat = plasticMat(capColor, 0.27, 0.75, 0.18);
  const tin = metalMat(METAL_TIN, 0.25, 1.15);
  const floorY = -0.98;

  // Main barrel + glossy dipped end caps (dog-bone silhouette).
  add(
    ctx.group,
    latheX([
      [0.0, -0.47],
      [0.335, -0.47],
      [0.335, 0.47],
      [0.0, 0.47],
    ]),
    bodyMat,
  );
  const rightCap: [number, number][] = [
    [0.0, 0.42],
    [0.335, 0.42],
    [0.362, 0.45],
    [0.378, 0.52],
    [0.364, 0.6],
    [0.312, 0.658],
    [0.22, 0.685],
    [0.0, 0.685],
  ];
  const leftCap: [number, number][] = rightCap.map(([r, y]) => [r, -y]).reverse() as [number, number][];
  add(ctx.group, latheX(rightCap), capMat);
  add(ctx.group, latheX(leftCap), capMat);

  // Colour bands
  const code = decodeResistorBands(model.label);
  const bandX = [-0.36, -0.2, -0.04, 0.34];
  bandX.forEach((x, i) => {
    const geo = new THREE.CylinderGeometry(0.343, 0.343, i === 3 ? 0.085 : 0.082, 56, 1, true);
    geo.rotateZ(Math.PI / 2);
    const mat = code.metallic[i]
      ? metalMat(code.colors[i], 0.3, 1.1)
      : plasticMat(code.colors[i], 0.34, 0.55, 0.25);
    add(ctx.group, geo, mat, { pos: [x, 0, 0], cast: false });
  });

  // Lead exit collars
  const collarGeo = new THREE.CylinderGeometry(0.075, 0.095, 0.075, 20);
  collarGeo.rotateZ(Math.PI / 2);

  for (let i = 0; i < 2; i++) {
    const side = i === 0 ? -1 : 1;
    const lead = add(
      ctx.group,
      leadGeometry([v3(side * 0.6, 0, 0), v3(side * 1.22, 0, 0), v3(side * 1.22, floorY, 0)], {
        radius: 0.05,
        bend: 0.14,
        capEnd: true,
      }),
      tin,
    );
    const collar = add(ctx.group, collarGeo, tin, { pos: [side * 0.7, 0, 0] });
    const rig = ctx.addPin(v3(side * 1.56, floorY + 0.11, 0), v3(side * 1.22, floorY + 0.22, 0.03));
    rig.add(lead, collar);
    ctx.addHit(i, new THREE.CylinderGeometry(0.16, 0.16, 0.7, 8), side * 1.22, floorY + 0.4, 0);
  }

  void capColor;
  return { cameraDir: v3(0.28, 0.66, 0.82), floorY };
}

/* ------------------------------------------------------------------ */
/* 2 · Axial diode                                                     */
/* ------------------------------------------------------------------ */

function buildDiode(ctx: BuildCtx, model: Model3D): BuilderResult {
  const body = parseColor(model.bodyColor, '#1b1f27');
  const band = parseColor(model.accent, '#c9ced6');
  const bodyHex = hexOf(body);
  const bodyMat = plasticMat(body, 0.36, 0.55, 0.25);
  const tin = metalMat(METAL_TIN, 0.25, 1.15);
  const floorY = -0.92;

  add(
    ctx.group,
    latheX([
      [0.0, -0.62],
      [0.19, -0.62],
      [0.275, -0.585],
      [0.3, -0.52],
      [0.3, 0.46],
      [0.285, 0.555],
      [0.22, 0.62],
      [0.0, 0.62],
    ]),
    bodyMat,
  );

  // Cathode band
  const bandGeo = new THREE.CylinderGeometry(0.305, 0.305, 0.12, 56, 1, true);
  bandGeo.rotateZ(Math.PI / 2);
  add(ctx.group, bandGeo, plasticMat(band, 0.3, 0.55, 0.25), { pos: [0.37, 0, 0], cast: false });

  // Curved laser marking on the front face
  const ink = isLightColor(bodyHex) ? 'rgba(20,26,36,0.86)' : 'rgba(240,238,230,0.9)';
  const textTex = makeTextDecalTexture(model.label || 'DIODE', {
    color: ink,
    width: 640,
    height: 160,
    sizeRatio: 0.58,
    family: FONT_SANS,
    ...ctx.texOpts(),
  });
  textTex.center.set(0.5, 0.5);
  textTex.rotation = -Math.PI / 2;
  textTex.flipY = false;
  textTex.needsUpdate = true;
  const arc = 1.25;
  const decalGeo = new THREE.CylinderGeometry(0.306, 0.306, 0.6, 14, 1, true, -arc / 2, arc);
  decalGeo.rotateZ(-Math.PI / 2);
  const decal = new THREE.Mesh(decalGeo, decalMaterial(textTex, { polygonOffset: false }));
  decal.position.set(-0.17, 0, 0);
  decal.renderOrder = 1;
  ctx.group.add(decal);

  const collarGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.06, 16);
  collarGeo.rotateZ(Math.PI / 2);

  for (let i = 0; i < 2; i++) {
    const side = i === 0 ? -1 : 1;
    const lead = add(
      ctx.group,
      leadGeometry([v3(side * 0.56, 0, 0), v3(side * 1.25, 0, 0), v3(side * 1.25, floorY, 0)], {
        radius: 0.05,
        bend: 0.13,
        capEnd: true,
      }),
      tin,
    );
    const collar = add(ctx.group, collarGeo, tin, { pos: [side * 0.63, 0, 0] });
    const rig = ctx.addPin(v3(side * 1.58, floorY + 0.11, 0), v3(side * 1.25, floorY + 0.22, 0.03));
    rig.add(lead, collar);
    ctx.addHit(i, new THREE.CylinderGeometry(0.16, 0.16, 0.66, 8), side * 1.25, floorY + 0.38, 0);
  }

  return { cameraDir: v3(0.3, 0.62, 0.84), floorY };
}

/* ------------------------------------------------------------------ */
/* 3 · 5 mm LED                                                        */
/* ------------------------------------------------------------------ */

function buildLed(ctx: BuildCtx, model: Model3D): BuilderResult {
  const lens = parseColor(model.bodyColor, '#e2402c');
  const glow = model.accent ? parseColor(model.accent, '#ff8a4c') : mixColor(lens, new THREE.Color('#ffd27a'), 0.3);
  const glowHex = hexOf(glow);
  const floorY = -1.35;

  // Dome + barrel
  const profile: [number, number][] = [
    [0.0, -0.3],
    [0.5, -0.3],
    [0.5, 0.52],
  ];
  const DOME_STEPS = 14;
  for (let i = 1; i <= DOME_STEPS; i++) {
    const a = (i / DOME_STEPS) * (Math.PI / 2);
    profile.push([0.5 * Math.cos(a), 0.52 + 0.5 * Math.sin(a)]);
  }
  const pts = profile.map(([r, y]) => new THREE.Vector2(Math.max(r, 0.0001), y));
  const domeMat = ctx.track(
    new THREE.MeshPhysicalMaterial({
      color: lens,
      roughness: 0.06,
      metalness: 0.0,
      clearcoat: 1,
      clearcoatRoughness: 0.03,
      transparent: true,
      opacity: 0.8,
      depthWrite: false,
      emissive: glow,
      emissiveIntensity: 0.44,
      envMapIntensity: 1.35,
    }),
  );
  const dome = add(ctx.group, new THREE.LatheGeometry(pts, 64), domeMat);
  dome.renderOrder = 2;

  // Flange with cathode flat (chord on +X)
  const flangeR = 0.555;
  const flatX = 0.475;
  const chord = Math.acos(flatX / flangeR);
  const flangeShape = new THREE.Shape();
  flangeShape.absarc(0, 0, flangeR, chord, Math.PI * 2 - chord, false);
  flangeShape.closePath();
  const flangeMat = ctx.track(
    new THREE.MeshPhysicalMaterial({
      color: mixColor(lens, new THREE.Color('#000000'), 0.08),
      roughness: 0.12,
      metalness: 0.0,
      clearcoat: 1,
      clearcoatRoughness: 0.06,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      emissive: glow,
      emissiveIntensity: 0.25,
      envMapIntensity: 1.2,
    }),
  );
  const flange = add(ctx.group, extrudeTopShape(flangeShape, 0.1, { bevelThickness: 0.016, bevelSize: 0.016, bevelSegments: 2, curveSegments: 36 }), flangeMat, {
    pos: [0, -0.265, 0],
  });
  flange.renderOrder = 2;

  // Inner lead frame (visible through the epoxy)
  const frameMat = metalMat('#d7d1c2', 0.36, 0.9);
  add(ctx.group, new THREE.BoxGeometry(0.11, 0.78, 0.05), frameMat, { pos: [-0.16, 0.08, 0] });
  add(ctx.group, new THREE.BoxGeometry(0.11, 0.72, 0.05), frameMat, { pos: [0.16, 0.04, 0] });
  const cup = add(ctx.group, new THREE.CylinderGeometry(0.135, 0.095, 0.14, 24, 1, true), frameMat, { pos: [0.16, 0.43, 0] });
  (cup.material as THREE.Material).side = THREE.DoubleSide;
  add(ctx.group, new THREE.CircleGeometry(0.1, 20), frameMat, { pos: [0.16, 0.505, 0], rot: [-Math.PI / 2, 0, 0] });

  const dieMat = ctx.track(
    new THREE.MeshStandardMaterial({ color: glow, emissive: glow, emissiveIntensity: 3.1, roughness: 0.4, metalness: 0 }),
  );
  add(ctx.group, new THREE.BoxGeometry(0.15, 0.055, 0.15), dieMat, { pos: [0.16, 0.535, 0], cast: false });

  // Halo sprite around the dome
  const halo = glowSprite(ctx.group, ctx.glowTexture, glowHex, 0.05, 0.42, 0.08, 2.4, 2.4, 0.42, false);
  const haloMat = halo.material as THREE.SpriteMaterial;
  ctx.track(haloMat);

  // Leads: anode (−X) longer, cathode (+X) shorter on the flat side.
  const tin = metalMat(METAL_TIN, 0.25, 1.15);
  for (let i = 0; i < 2; i++) {
    const side = i === 0 ? -1 : 1;
    const endY = i === 0 ? floorY : floorY + 0.14;
    const lead = add(
      ctx.group,
      leadGeometry([v3(side * 0.17, -0.28, 0), v3(side * 0.17, endY, 0)], { radius: 0.052, capEnd: true }),
      tin,
    );
    const rig = ctx.addPin(v3(side * 0.55, endY + 0.11, 0.04), v3(side * 0.17, endY - 0.26 + 0.26, 0.05), 0.6);
    rig.add(lead);
    ctx.addHit(i, new THREE.CylinderGeometry(0.15, 0.15, Math.abs(endY + 0.28), 8), side * 0.17, (endY - 0.28) / 2, 0);
  }

  const animate = (time: number, reduced: boolean) => {
    const p = reduced ? 0 : Math.sin(time * 1.7);
    domeMat.emissiveIntensity = 0.44 + 0.1 * p;
    flangeMat.emissiveIntensity = 0.24 + 0.06 * p;
    dieMat.emissiveIntensity = 2.9 + 0.6 * p;
    haloMat.opacity = 0.4 + 0.08 * p;
  };

  return { cameraDir: v3(0.38, 0.44, 0.82), floorY, animate };
}

/* ------------------------------------------------------------------ */
/* 4 · Radial capacitor (electrolytic / film / photodiode)             */
/* ------------------------------------------------------------------ */

function buildElectrolytic(ctx: BuildCtx, model: Model3D): BuilderResult {
  const base = parseColor(model.bodyColor, '#1f4e8c');
  let stripe = parseColor(model.accent, '#e8ecf0');
  if (Math.abs(base.r - stripe.r) + Math.abs(base.g - stripe.g) + Math.abs(base.b - stripe.b) < 0.22) {
    stripe = new THREE.Color('#e9edf2');
  }
  const baseHex = hexOf(base);
  const stripeHex = hexOf(stripe);
  const R = 0.62;
  const H = 1.42;
  const floorY = -1.55;

  const label = model.label || '';
  const capMatch = label.match(/(\d+(?:[.,]\d+)?)\s*(?:µ|μ|u)?\s*F/i);
  const voltMatch = label.match(/(\d+(?:[.,]\d+)?)\s*V(?![a-z])/i);
  const capText = capMatch ? capMatch[0].replace(/\s+/g, ' ').replace(',', '.') : '470 µF';
  const voltText = voltMatch ? voltMatch[0].replace(/\s+/g, ' ').replace(',', '.') : '25 V';

  const sleeveTex = makeSleeveTexture({ base: baseHex, stripe: stripeHex, capText, voltText, tempText: '105°C', ...ctx.texOpts() });
  const sleeveMat = ctx.track(
    new THREE.MeshPhysicalMaterial({
      map: sleeveTex,
      roughness: 0.3,
      metalness: 0.18,
      clearcoat: 0.55,
      clearcoatRoughness: 0.2,
      envMapIntensity: 1.0,
    }),
  );
  add(ctx.group, new THREE.CylinderGeometry(R, R, H, 72, 1, true), sleeveMat);

  // Top: aluminium can lid with rim, scored vent and subtle gloss
  const topY = H / 2;
  const alu = metalMat('#c3cbd3', 0.28, 1.1);
  const aluDark = metalMat('#a7b0b8', 0.34, 1.0);
  add(ctx.group, new THREE.CylinderGeometry(R * 0.93, R * 0.93, 0.05, 56), alu, { pos: [0, topY + 0.012, 0] });
  const rim = add(ctx.group, new THREE.TorusGeometry(R * 0.95, 0.042, 14, 72), aluDark, { pos: [0, topY, 0], rot: [Math.PI / 2, 0, 0] });
  rim.castShadow = true;

  const grooveMat = matteMat('#59636d', 0.55);
  for (let k = 0; k < 3; k++) {
    const bar = add(ctx.group, new THREE.BoxGeometry(0.36, 0.012, 0.046), grooveMat, {
      pos: [0, topY + 0.042, 0],
      rot: [0, (k * Math.PI * 2) / 3, 0],
      cast: false,
    });
    bar.translateX(0.1);
  }
  add(ctx.group, new THREE.CylinderGeometry(0.075, 0.075, 0.014, 20), grooveMat, { pos: [0, topY + 0.041, 0], cast: false });

  // Bottom rubber bung
  add(ctx.group, new THREE.CylinderGeometry(R * 0.9, R * 0.85, 0.1, 48), matteMat('#14171b', 0.85), { pos: [0, -H / 2 - 0.025, 0] });

  // Polarity mark on top lid near the positive (−X) side
  const plusMat = matteMat(baseHex, 0.5);
  const pcx = -0.36;
  const pcz = 0.16;
  add(ctx.group, new THREE.BoxGeometry(0.14, 0.012, 0.038), plusMat, { pos: [pcx, topY + 0.041, pcz], cast: false });
  add(ctx.group, new THREE.BoxGeometry(0.038, 0.012, 0.14), plusMat, { pos: [pcx, topY + 0.041, pcz], cast: false });

  // Leads: + on −X (longer), − on +X under the stripe (slightly shorter)
  const tin = metalMat(METAL_TIN, 0.25, 1.15);
  for (let i = 0; i < 2; i++) {
    const side = i === 0 ? -1 : 1;
    const endY = i === 0 ? floorY : floorY + 0.11;
    const lead = add(
      ctx.group,
      leadGeometry([v3(side * 0.25, -H / 2 - 0.02, 0), v3(side * 0.25, endY, 0)], { radius: 0.05, capEnd: true }),
      tin,
    );
    const rig = ctx.addPin(v3(side * 0.7, endY + 0.12, 0.05), v3(side * 0.25, endY - 0.34 + 0.2, 0.02), 0.62);
    rig.add(lead);
    ctx.addHit(i, new THREE.CylinderGeometry(0.17, 0.17, 0.86, 8), side * 0.25, floorY + 0.55, 0);
  }

  return { cameraDir: v3(0.4, 0.42, 0.82), floorY };
}

function buildFilmCap(ctx: BuildCtx, model: Model3D): BuilderResult {
  const base = parseColor(model.bodyColor, '#d9a13b');
  const accent = parseColor(model.accent, '#ee5b2b');
  const baseHex = hexOf(base);
  const ink = isLightColor(baseHex, 0.5) ? 'rgba(24,26,30,0.9)' : 'rgba(244,240,230,0.9)';
  const floorY = -1.25;
  const W = 1.3;
  const H = 1.14;
  const D = 0.58;

  add(ctx.group, new RoundedBoxGeometry(W, H, D, 5, 0.08), plasticMat(base, 0.28, 0.7, 0.2));

  const text = model.label || 'Film Capacitor';
  const tex = makeTextDecalTexture(text, {
    color: ink,
    sub: 'FILM CAP',
    subColor: ink.replace(/[\d.]+\)$/, '0.7)'),
    width: 640,
    height: 300,
    maxLines: 2,
    sizeRatio: 0.3,
    family: FONT_SANS,
    ...ctx.texOpts(),
  });
  frontDecal(ctx.group, W * 0.82, H * 0.62, tex, 0, 0.02, D / 2 + 0.006);

  // Thin accent edge line across the top for a designed look
  add(ctx.group, new THREE.BoxGeometry(W * 0.72, 0.012, 0.035), matteMat(hexOf(accent), 0.5), {
    pos: [0, H / 2 + 0.001, D * 0.3],
    cast: false,
  });

  const tin = metalMat(METAL_TIN, 0.25, 1.15);
  for (let i = 0; i < 2; i++) {
    const side = i === 0 ? -1 : 1;
    const lead = add(
      ctx.group,
      leadGeometry([v3(side * 0.32, -H / 2 + 0.08, 0), v3(side * 0.32, floorY, 0)], { radius: 0.05, capEnd: true }),
      tin,
    );
    const rig = ctx.addPin(v3(side * 0.64, floorY + 0.12, 0.06), v3(side * 0.32, floorY + 0.2, 0.03), 0.6);
    rig.add(lead);
    ctx.addHit(i, new THREE.CylinderGeometry(0.16, 0.16, 0.6, 8), side * 0.32, floorY + 0.36, 0);
  }

  return { cameraDir: v3(0.3, 0.36, 0.88), floorY };
}

function buildPhotodiode(ctx: BuildCtx, model: Model3D): BuilderResult {
  const base = parseColor(model.bodyColor, '#20242b');
  const accent = parseColor(model.accent, '#38bdf8');
  const accentHex = hexOf(accent);
  const baseHex = hexOf(base);
  const floorY = -0.95;
  const W = 1.4;
  const D = 1.4;

  add(ctx.group, new RoundedBoxGeometry(W, 0.26, D, 5, 0.1), plasticMat(base, 0.32, 0.65, 0.2));

  // Active-area lens dome
  const lensMat = ctx.track(
    new THREE.MeshPhysicalMaterial({
      color: mixColor(base, accent, 0.3),
      roughness: 0.05,
      metalness: 0.2,
      clearcoat: 1,
      clearcoatRoughness: 0.03,
      emissive: accent,
      emissiveIntensity: 0.22,
      envMapIntensity: 1.6,
    }),
  );
  const domeGeo = new THREE.SphereGeometry(0.48, 48, 18, 0, Math.PI * 2, 0, Math.PI / 2);
  domeGeo.scale(1, 0.5, 1);
  add(ctx.group, domeGeo, lensMat, { pos: [0, 0.125, 0] });

  // Chip + bond ring under the lens
  add(ctx.group, new THREE.CylinderGeometry(0.5, 0.5, 0.035, 48), metalMat('#c7ccd3', 0.24, 1.2), { pos: [0, 0.128, 0] });
  const chipMat = ctx.track(
    new THREE.MeshStandardMaterial({ color: darken(mixColor(base, accent, 0.35), 0.2), roughness: 0.25, metalness: 0.5, emissive: accent, emissiveIntensity: 0.35 }),
  );
  add(ctx.group, new THREE.CylinderGeometry(0.31, 0.31, 0.045, 40), chipMat, { pos: [0, 0.155, 0] });
  add(ctx.group, new THREE.TorusGeometry(0.21, 0.014, 8, 40), metalMat(METAL_GOLD, 0.25, 1.2), { pos: [0, 0.182, 0], rot: [Math.PI / 2, 0, 0] });
  const haloMat = ctx.track(
    new THREE.SpriteMaterial({
      map: ctx.glowTexture,
      color: accentHex,
      blending: THREE.AdditiveBlending,
      transparent: true,
      depthWrite: false,
      opacity: 0.3,
    }),
  );
  const halo = new THREE.Sprite(haloMat);
  halo.position.set(0, 0.42, 0);
  halo.scale.set(1.9, 1.5, 1);
  halo.renderOrder = 5;
  ctx.group.add(halo);

  // Laser marking along the front edge
  const label = model.label || 'BPW34';
  const ink = isLightColor(baseHex, 0.5) ? 'rgba(20,26,36,0.85)' : 'rgba(238,240,244,0.84)';
  const tex = makeTextDecalTexture(label, { color: ink, width: 512, height: 120, sizeRatio: 0.62, family: FONT_SANS, ...ctx.texOpts() });
  const decalGeo = new THREE.PlaneGeometry(W * 0.62, 0.18);
  decalGeo.rotateX(-Math.PI / 2);
  const decal = new THREE.Mesh(decalGeo, decalMaterial(tex));
  decal.position.set(0, 0.134, D / 2 - 0.17);
  decal.renderOrder = 1;
  ctx.group.add(decal);

  // Cathode index dot beside the lens (+X edge)
  add(ctx.group, new THREE.CylinderGeometry(0.055, 0.055, 0.012, 20), matteMat('#e8ecf0', 0.4), {
    pos: [W / 2 - 0.16, 0.135, D / 2 - 0.17],
    cast: false,
  });

  const tin = metalMat(METAL_TIN, 0.25, 1.15);
  for (let i = 0; i < 2; i++) {
    const side = i === 0 ? -1 : 1;
    const lead = add(
      ctx.group,
      leadGeometry([v3(side * 0.35, -0.08, 0), v3(side * 0.35, floorY, 0)], { radius: 0.055, capEnd: true }),
      tin,
    );
    const rig = ctx.addPin(v3(side * 0.72, floorY + 0.12, 0.08), v3(side * 0.35, floorY + 0.2, 0.03), 0.6);
    rig.add(lead);
    ctx.addHit(i, new THREE.CylinderGeometry(0.16, 0.16, 0.62, 8), side * 0.35, floorY + 0.38, 0);
  }

  const animate = (time: number, reduced: boolean) => {
    const p = reduced ? 0 : Math.sin(time * 1.2);
    lensMat.emissiveIntensity = 0.22 + 0.08 * p;
    haloMat.opacity = 0.28 + 0.05 * p;
  };

  return { cameraDir: v3(0.28, 0.82, 0.62), floorY, animate };
}

/* ------------------------------------------------------------------ */
/* 5 · TO-92                                                           */
/* ------------------------------------------------------------------ */

function buildTo92(ctx: BuildCtx, model: Model3D): BuilderResult {
  const body = parseColor(model.bodyColor, '#1a1d22');
  const accent = parseColor(model.accent, '#ee5b2b');
  const floorY = -1.8;
  const H = 1.3;

  // D-shaped cross-section: flat face toward +Z, semicircular back toward −Z.
  const s = new THREE.Shape();
  s.moveTo(-0.4, -0.27);
  s.quadraticCurveTo(-0.5, -0.27, -0.5, -0.17);
  s.lineTo(-0.5, 0);
  s.absarc(0, 0, 0.5, Math.PI, 0, true);
  s.lineTo(0.5, -0.17);
  s.quadraticCurveTo(0.5, -0.27, 0.4, -0.27);
  s.closePath();
  add(
    ctx.group,
    extrudeTopShape(s, H, { bevelThickness: 0.06, bevelSize: 0.055, bevelSegments: 4, curveSegments: 32 }),
    plasticMat(body, 0.46, 0.45, 0.3),
  );

  // Front laser marking
  const tex = makeTextDecalTexture(model.label || 'TO-92', {
    color: 'rgba(236,232,220,0.86)',
    sub: 'TO-92',
    subColor: hexOf(accent),
    bar: hexOf(accent),
    width: 384,
    height: 620,
    maxLines: 3,
    sizeRatio: 0.2,
    family: FONT_SANS,
    ...ctx.texOpts(),
  });
  frontDecal(ctx.group, 0.58, 0.94, tex, 0, -0.02, 0.331);

  const tin = metalMat(METAL_TIN, 0.25, 1.15);
  const hitGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.86, 8);
  const anchors: [number, number, number][] = [
    [-0.6, floorY + 0.14, 0.14],
    [0, floorY + 0.12, 0.38],
    [0.6, floorY + 0.14, 0.14],
  ];
  for (let i = 0; i < 3; i++) {
    const xi = (i - 1) * 0.25;
    const lead = add(
      ctx.group,
      leadGeometry([v3(xi * 0.7, -0.58, 0), v3(xi, -0.82, 0), v3(xi, floorY, 0)], { radius: 0.046, bend: 0.1, capEnd: true }),
      tin,
    );
    const rig = ctx.addPin(v3(anchors[i][0], anchors[i][1], anchors[i][2]), v3(xi, floorY + 0.22, 0.05), 0.6);
    rig.add(lead);
    ctx.addHit(i, hitGeo, xi, floorY + 0.54, 0);
  }

  return { cameraDir: v3(0.44, 0.36, 0.82), floorY };
}

/* ------------------------------------------------------------------ */
/* 6 · TO-220                                                          */
/* ------------------------------------------------------------------ */

function buildTo220(ctx: BuildCtx, model: Model3D): BuilderResult {
  const body = parseColor(model.bodyColor, '#1b1e24');
  const accent = parseColor(model.accent, '#ee5b2b');
  const floorY = -2.0;

  // Epoxy body
  add(ctx.group, new RoundedBoxGeometry(1.06, 1.34, 0.44, 5, 0.07), plasticMat(body, 0.45, 0.42, 0.32), {
    pos: [0, -0.06, 0],
  });

  // Metal tab with mounting hole (behind the body, protruding at the top)
  const tabShape = roundedRectShape(-0.53, -0.62, 1.06, 1.9, 0.16);
  tabShape.holes.push(circleHole(0, 1.0, 0.155));
  const tabGeo = new THREE.ExtrudeGeometry(tabShape, {
    depth: 0.075,
    steps: 1,
    bevelEnabled: true,
    bevelThickness: 0.016,
    bevelSize: 0.016,
    bevelSegments: 2,
    curveSegments: 28,
  });
  const brushed = makeBrushedTexture(ctx.anisotropy);
  ctx.track(brushed);
  const tabMat = metalMat('#cbd1d8', 0.62, 1.1);
  tabMat.roughnessMap = brushed;
  add(ctx.group, tabGeo, tabMat, { pos: [0, 0, -0.292] });

  // Front face decal
  const tex = makeTextDecalTexture(model.label || 'TO-220', {
    color: 'rgba(238,234,224,0.92)',
    sub: 'TO-220',
    subColor: hexOf(accent),
    bar: hexOf(accent),
    width: 512,
    height: 640,
    maxLines: 2,
    sizeRatio: 0.27,
    family: FONT_SANS,
    ...ctx.texOpts(),
  });
  frontDecal(ctx.group, 0.84, 1.04, tex, 0, -0.06, 0.224);

  const tin = metalMat(METAL_TIN, 0.25, 1.15);
  const hitGeo = new THREE.CylinderGeometry(0.15, 0.15, 0.95, 8);
  const anchors: [number, number, number][] = [
    [-0.66, floorY + 0.14, 0.36],
    [0, floorY + 0.12, 0.48],
    [0.66, floorY + 0.14, 0.36],
  ];
  for (let i = 0; i < 3; i++) {
    const xi = (i - 1) * 0.31;
    const lead = add(
      ctx.group,
      leadGeometry(
        [v3(xi, -0.66, 0.04), v3(xi, -0.86, 0.04), v3(xi, -1.02, 0.16), v3(xi, floorY, 0.16)],
        { radius: 0.052, bend: 0.1, capEnd: true },
      ),
      tin,
    );
    const rig = ctx.addPin(v3(anchors[i][0], anchors[i][1], anchors[i][2]), v3(xi, floorY + 0.24, 0.16), 0.64);
    rig.add(lead);
    ctx.addHit(i, hitGeo, xi, floorY + 0.6, 0.16);
  }

  return { cameraDir: v3(0.42, 0.34, 0.84), floorY };
}

/* ------------------------------------------------------------------ */
/* 7 · DIP integrated circuit                                          */
/* ------------------------------------------------------------------ */

function buildDip(ctx: BuildCtx, model: Model3D, plan: PinPlan): BuilderResult {
  const n = plan.count;
  const half = n / 2;
  const pitch = 0.5;
  // DIP-24/28 use the classic 600 mil wide body; smaller packages are 300 mil.
  const W = n >= 24 ? 2.6 : 1.55;
  const H = 0.4;
  const shoulder = 0.2;
  const drop = 0.72;
  const rootY = 0;
  const floorY = rootY - drop;

  const body = parseColor(model.bodyColor, '#1b1e24');
  const accent = parseColor(model.accent, '#ee5b2b');
  const bodyHex = hexOf(body);

  // DIP geometry: the long axis is X. Pin 1 is bottom-left (near side, +Z),
  // numbering runs left -> right along +Z, then right -> left along -Z.
  const pinSpan = (half - 1) * pitch;
  const L = pinSpan + 0.92;
  const a = L / 2;
  const b = W / 2;
  const rc = 0.09;
  const rn = 0.24;

  // Top-view outline with a real semicircular notch at the LEFT (−X) end.
  // Shape XY maps to world XZ with world z = −shapeY.
  const outline = new THREE.Shape();
  outline.moveTo(-a + rc, -b);
  outline.lineTo(a - rc, -b);
  outline.absarc(a - rc, -b + rc, rc, -Math.PI / 2, 0, false);
  outline.lineTo(a, b - rc);
  outline.absarc(a - rc, b - rc, rc, 0, Math.PI / 2, false);
  outline.lineTo(-a + rc, b);
  outline.absarc(-a + rc, b - rc, rc, Math.PI / 2, Math.PI, false);
  outline.lineTo(-a, rn);
  outline.absarc(-a, 0, rn, Math.PI / 2, -Math.PI / 2, true);
  outline.lineTo(-a, -b + rc);
  outline.closePath();

  add(
    ctx.group,
    extrudeTopShape(outline, H, { bevelThickness: 0.055, bevelSize: 0.045, bevelSegments: 3, curveSegments: 22 }),
    plasticMat(body, 0.5, 0.4, 0.35),
  );

  // Top laser-marked label (shifted slightly right to clear the end notch).
  const planeW = L - 0.78;
  const planeD = W - 0.42;
  const tex = makeDipLabelTexture(model.label || 'IC', plan.frame, hexOf(accent), planeW / planeD, ctx.texOpts());
  topDecal(ctx.group, planeW, planeD, tex, 0.14, H / 2 + 0.004, 0);

  // Pin-1 dimple at bottom-left in top view (world x ≈ −L/2, z ≈ +W/2).
  const dx = -a + 0.31;
  const dz = b - 0.27;
  const dimpleGeo = new THREE.CircleGeometry(0.07, 24);
  dimpleGeo.rotateX(-Math.PI / 2);
  add(ctx.group, dimpleGeo, new THREE.MeshBasicMaterial({ color: 0x05080c }), { pos: [dx, H / 2 + 0.0045, dz], cast: false, receive: false });
  const ringGeo = new THREE.RingGeometry(0.075, 0.1, 28);
  ringGeo.rotateX(-Math.PI / 2);
  add(ctx.group, ringGeo, new THREE.MeshStandardMaterial({ color: lighten(body, 0.3), roughness: 0.55, metalness: 0.1 }), {
    pos: [dx, H / 2 + 0.003, dz],
    cast: false,
    receive: false,
  });

  // Gull-wing legs along the two long sides (±Z), extending outward.
  const legGeo = formedLegGeometry(shoulder, drop, 0.11);
  const tin = metalMat(METAL_TIN, 0.26, 1.15);
  const hitGeo = new THREE.BoxGeometry(0.26, 0.58, 0.24);

  for (let i = 0; i < n; i++) {
    const side = i < half ? 1 : -1; // +1 = near/bottom row (pins 1..N/2), −1 = far/top row
    const k = i < half ? i : n - 1 - i;
    const px = -pinSpan / 2 + k * pitch;
    const pz = side * b;
    const leg = add(ctx.group, legGeo, tin, {
      pos: [px, rootY, pz],
      rot: [0, side > 0 ? -Math.PI / 2 : Math.PI / 2, 0],
    });
    const anchor = v3(px, rootY - 0.12, side * (b + 0.44));
    const glow = v3(px, floorY + 0.16, side * (b + shoulder - 0.02));
    const rig = ctx.addPin(anchor, glow, 0.52);
    rig.add(leg);
    ctx.addHit(i, hitGeo, px, rootY - 0.34, side * (b + shoulder - 0.02));
  }

  void bodyHex;
  const animate = undefined;
  // Nearly top-down, aligned with the package long axis so the notch, pin-1
  // marker, row numbering and printed part number are all upright and legible.
  // The elevation is steep enough (~68°) that the far row of legs peeks out
  // above the body instead of being hidden behind it.
  // fitScale grows with package length so the long DIP-20/24/28 bodies keep a
  // safe margin inside the narrow portrait hero panel on mobile and desktop.
  const fitScale = n <= 8 ? 0.84 : n <= 14 ? 0.85 : n <= 16 ? 0.88 : n <= 20 ? 0.91 : 0.92;
  return { cameraDir: v3(0.02, 1.55, 0.62), floorY, fitScale, animate };
}


/* ------------------------------------------------------------------ */
/* 8 · HC-49 crystal                                                   */
/* ------------------------------------------------------------------ */

function buildCrystal(ctx: BuildCtx, model: Model3D): BuilderResult {
  const metal = parseColor(model.bodyColor, '#d2d7dd');
  const metalHex = hexOf(metal);
  const accent = parseColor(model.accent, '#ee5b2b');
  const floorY = -0.98;
  const L = 2.62;
  const W = 1.08;
  const H = 0.56;
  const brushed = makeBrushedTexture(ctx.anisotropy);
  ctx.track(brushed);

  const canMat = metalMat(metal, 0.56, 1.25);
  canMat.roughnessMap = brushed;
  const lidMat = metalMat(lighten(metal, 0.08), 0.5, 1.3);
  lidMat.roughnessMap = brushed;

  const canShape = roundedRectShape(-L / 2, -W / 2, L, W, W / 2);
  add(ctx.group, extrudeTopShape(canShape, H, { bevelThickness: 0.15, bevelSize: 0.11, bevelSegments: 5, curveSegments: 30 }), canMat);

  const topY = H / 2;
  const lidShape = roundedRectShape(-L * 0.37, -W * 0.32, L * 0.74, W * 0.64, W * 0.32);
  add(ctx.group, extrudeTopShape(lidShape, 0.11, { bevelThickness: 0.045, bevelSize: 0.035, bevelSegments: 4, curveSegments: 26 }), lidMat, {
    pos: [0, topY + 0.015, 0],
  });

  // Printed frequency marking
  const label = model.label || '';
  const freq = label.match(/(\d+(?:[.,]\d+)?\s*(?:MHz|kHz|GHz))/i);
  const ink = isLightColor(metalHex, 0.55) ? 'rgba(22,30,40,0.84)' : 'rgba(240,243,246,0.88)';
  const inkSoft = hexOf(mixColor(parseColor(ink, '#1a222c'), accent, 0.35));
  const tex = makeTextDecalTexture(freq ? freq[0] : label || '12.000 MHz', {
    color: ink,
    sub: 'HC-49S',
    subColor: inkSoft,
    width: 768,
    height: 260,
    family: FONT_MONO,
    sizeRatio: 0.42,
    ...ctx.texOpts(),
  });
  topDecal(ctx.group, L * 0.66, W * 0.48, tex, 0, topY + 0.015 + 0.055 + 0.012, 0);

  const tin = metalMat(METAL_TIN, 0.25, 1.15);
  for (let i = 0; i < 2; i++) {
    const side = i === 0 ? -1 : 1;
    const lead = add(
      ctx.group,
      leadGeometry([v3(side * 0.82, -0.16, 0), v3(side * 0.82, floorY, 0)], { radius: 0.06, capEnd: true }),
      tin,
    );
    const rig = ctx.addPin(v3(side * 1.16, floorY + 0.12, 0.06), v3(side * 0.82, floorY + 0.2, 0.03), 0.6);
    rig.add(lead);
    ctx.addHit(i, new THREE.CylinderGeometry(0.17, 0.17, 0.6, 8), side * 0.82, floorY + 0.38, 0);
  }

  return { cameraDir: v3(0.34, 0.7, 0.76), floorY };
}

/* ------------------------------------------------------------------ */
/* 9 · Seven-segment display                                           */
/* ------------------------------------------------------------------ */

type SegId = 'a' | 'b' | 'c' | 'd' | 'e' | 'f' | 'g';

const DIGIT_SEGMENTS: Record<string, SegId[]> = {
  '0': ['a', 'b', 'c', 'd', 'e', 'f'],
  '1': ['b', 'c'],
  '2': ['a', 'b', 'g', 'e', 'd'],
  '3': ['a', 'b', 'g', 'c', 'd'],
  '4': ['f', 'g', 'b', 'c'],
  '5': ['a', 'f', 'g', 'c', 'd'],
  '6': ['a', 'f', 'g', 'e', 'c', 'd'],
  '7': ['a', 'b', 'c'],
  '8': ['a', 'b', 'c', 'd', 'e', 'f', 'g'],
  '9': ['a', 'b', 'c', 'd', 'f', 'g'],
};

const SEG_LAYOUT: Record<SegId, { x: number; z: number; horiz: boolean }> = {
  a: { x: 0, z: -0.64, horiz: true },
  g: { x: 0, z: 0.0, horiz: true },
  d: { x: 0, z: 0.64, horiz: true },
  f: { x: -0.37, z: -0.335, horiz: false },
  b: { x: 0.37, z: -0.335, horiz: false },
  e: { x: -0.37, z: 0.335, horiz: false },
  c: { x: 0.37, z: 0.335, horiz: false },
};

function buildSevenSeg(ctx: BuildCtx, model: Model3D): BuilderResult {
  const body = parseColor(model.bodyColor, '#1d1f25');
  const lit = parseColor(model.accent, '#ff4a2a');
  const litHex = hexOf(lit);
  const floorY = -1.0;
  const BW = 1.95;
  const BD = 2.72;
  const BH = 0.52;
  const topY = BH / 2;

  add(ctx.group, new RoundedBoxGeometry(BW, BH, BD, 5, 0.09), plasticMat(body, 0.55, 0.25, 0.4));
  // Glossy black face plate
  add(ctx.group, new RoundedBoxGeometry(1.64, 0.05, 2.3, 4, 0.07), plasticMat('#0a0b0e', 0.14, 1.0, 0.08), {
    pos: [0, topY + 0.018, 0],
  });
  const faceTop = topY + 0.018 + 0.025;

  // Segment geometry (italic shear applied in the digit plane, then extruded)
  const buildSegGeo = (horiz: boolean): THREE.BufferGeometry => {
    const shape = horiz ? segmentShape(0.56, 0.15) : segmentShape(0.56, 0.15);
    // Custom italic shear: x += 0.085 · v where v is the digit-up coordinate.
    // For horizontal bars shape.x is horizontal; for vertical bars we rotate the
    // sheared bar around the digit normal.
    if (horiz) {
      const pts = shape.getPoints(1).map((p) => new THREE.Vector2(p.x + 0.085 * p.y, p.y));
      const s = new THREE.Shape(pts);
      const geo = new THREE.ExtrudeGeometry(s, { depth: 0.022, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 2 });
      geo.rotateX(-Math.PI / 2);
      geo.translate(0, 0.012, 0);
      return geo;
    }
    // Vertical bar: start from a bar whose long axis is Y, shear x by 0.085·y, extrude.
    const h = 0.56 / 2;
    const t = 0.15 / 2;
    const tip = 0.15 * 0.55;
    const raw: [number, number][] = [
      [0, -h],
      [t, -h + tip],
      [t, h - tip],
      [0, h],
      [-t, h - tip],
      [-t, -h + tip],
    ];
    const pts = raw.map(([x, y]) => new THREE.Vector2(x + 0.085 * y, y));
    const s = new THREE.Shape(pts);
    const geo = new THREE.ExtrudeGeometry(s, { depth: 0.022, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 2 });
    geo.rotateX(-Math.PI / 2);
    geo.translate(0, 0.012, 0);
    return geo;
  };
  const segGeoH = buildSegGeo(true);
  const segGeoV = buildSegGeo(false);

  const unlitMat = ctx.track(
    new THREE.MeshPhysicalMaterial({
      color: darken(lit, 0.82),
      roughness: 0.2,
      metalness: 0.0,
      clearcoat: 0.9,
      clearcoatRoughness: 0.12,
      transparent: true,
      opacity: 0.94,
    }),
  );
  const litMat = ctx.track(
    new THREE.MeshStandardMaterial({
      color: lit,
      emissive: lit,
      emissiveIntensity: 2.5,
      roughness: 0.35,
      metalness: 0.0,
    }),
  );

  // Pick the digit to display: an explicit single digit in the label, else 5.
  let digit = '5';
  const dm = (model.label || '').match(/^\s*([0-9])\s*$/);
  if (dm) digit = dm[1];
  const onSegs = new Set(DIGIT_SEGMENTS[digit] ?? DIGIT_SEGMENTS['5']);

  const digitCX = 0;
  const digitCZ = -0.02;
  (Object.keys(SEG_LAYOUT) as SegId[]).forEach((id) => {
    const seg = SEG_LAYOUT[id];
    const mesh = add(ctx.group, seg.horiz ? segGeoH : segGeoV, onSegs.has(id) ? litMat : unlitMat, {
      pos: [digitCX + seg.x, faceTop - 0.004, digitCZ + seg.z],
      cast: false,
    });
    mesh.receiveShadow = false;
  });

  // Decimal point (unlit for "5")
  const dp = add(ctx.group, new THREE.CylinderGeometry(0.07, 0.07, 0.04, 24), unlitMat, {
    pos: [digitCX + 0.56, faceTop + 0.018, digitCZ + 0.72],
    cast: false,
  });
  dp.receiveShadow = false;

  // Warm glow hovering above the lit digit
  const haloMat = ctx.track(
    new THREE.SpriteMaterial({
      map: ctx.glowTexture,
      color: litHex,
      blending: THREE.AdditiveBlending,
      transparent: true,
      depthWrite: false,
      opacity: 0.26,
    }),
  );
  const halo = new THREE.Sprite(haloMat);
  halo.position.set(digitCX, faceTop + 0.24, digitCZ);
  halo.scale.set(1.9, 1.9, 1);
  halo.renderOrder = 4;
  ctx.group.add(halo);

  // Legs: 5 per side on ±X, counter-clockwise from top view (pin 1 top-left).
  const shoulder = 0.2;
  const legDrop = 1.0;
  const legGeo = formedLegGeometry(shoulder, legDrop, 0.12);
  const tin = metalMat(METAL_TIN, 0.26, 1.15);
  const hitGeo = new THREE.BoxGeometry(0.24, 0.76, 0.26);
  const zs = [-1.0, -0.5, 0.0, 0.5, 1.0];
  for (let i = 0; i < 10; i++) {
    const isLeft = i < 5;
    const side = isLeft ? -1 : 1;
    const k = isLeft ? i : 9 - i;
    const z = zs[k];
    const leg = add(ctx.group, legGeo, tin, {
      pos: [side * (BW / 2), 0, z],
      rot: [0, side < 0 ? Math.PI : 0, 0],
    });
    const footX = side * (BW / 2 + shoulder + 0.014);
    const rig = ctx.addPin(v3(side * (BW / 2 + 0.62), floorY + 0.15, z), v3(footX, floorY + 0.2, z), 0.58);
    rig.add(leg);
    ctx.addHit(i, hitGeo, side * (BW / 2 + shoulder - 0.02), -0.44, z);
  }

  const animate = (time: number, reduced: boolean) => {
    const p = reduced ? 0 : Math.sin(time * 1.8);
    litMat.emissiveIntensity = 2.45 + 0.28 * p;
    haloMat.opacity = 0.24 + 0.05 * p;
  };

  return { cameraDir: v3(0.27, 0.92, 0.62), floorY, animate };
}

/* ------------------------------------------------------------------ */
/* 10 · Metal can                                                      */
/* ------------------------------------------------------------------ */

function buildCan(ctx: BuildCtx, model: Model3D, plan: PinPlan): BuilderResult {
  const n = plan.count;
  const metal = parseColor(model.bodyColor, '#cfd5db');
  const metalHex = hexOf(metal);
  const accent = parseColor(model.accent, '#ee5b2b');
  const floorY = -1.3;
  const brushed = makeBrushedTexture(ctx.anisotropy);
  ctx.track(brushed);

  // Header base
  const headerMat = metalMat(darken(metal, 0.1), 0.34, 1.05);
  add(ctx.group, new THREE.CylinderGeometry(0.62, 0.62, 0.1, 64), headerMat, { pos: [0, 0.05, 0] });
  add(ctx.group, new THREE.TorusGeometry(0.6, 0.036, 12, 72), metalMat(lighten(metal, 0.05), 0.24, 1.25), {
    pos: [0, 0.1, 0],
    rot: [Math.PI / 2, 0, 0],
  });
  // Glass-to-metal seal underside
  add(ctx.group, new THREE.CylinderGeometry(0.47, 0.47, 0.035, 48), glossMat('#14181d', 0.1, 1), { pos: [0, -0.012, 0] });

  // Index tab pointing toward pin 1 (front-left, 150°)
  const a1 = (150 * Math.PI) / 180;
  const tab = add(ctx.group, new RoundedBoxGeometry(0.24, 0.09, 0.15, 2, 0.025), headerMat, {
    pos: [Math.cos(a1) * 0.67, 0.05, Math.sin(a1) * 0.67],
  });
  tab.rotation.y = -a1;

  // Can cap
  const capMat = metalMat(metal, 0.52, 1.3);
  capMat.roughnessMap = brushed;
  const capProfile: [number, number][] = [
    [0.52, 0.09],
    [0.52, 0.96],
    [0.512, 1.01],
    [0.478, 1.055],
    [0.41, 1.088],
    [0.28, 1.1],
    [0.0, 1.1],
  ];
  const cap = add(
    ctx.group,
    new THREE.LatheGeometry(
      capProfile.map(([r, y]) => new THREE.Vector2(Math.max(r, 0.0001), y)),
      72,
    ),
    capMat,
  );
  cap.receiveShadow = true;

  // Top laser marking
  const topY = 1.1;
  const ink = isLightColor(metalHex, 0.55) ? '#0f1720' : '#eef2f5';
  const topTex = makeCanTopTexture(model.label || 'TO-18', plan.frame, ink, ctx.texOpts());
  const decalGeo = new THREE.PlaneGeometry(0.9, 0.9);
  decalGeo.rotateX(-Math.PI / 2);
  const decal = new THREE.Mesh(decalGeo, decalMaterial(topTex));
  decal.position.set(0, topY + 0.006, 0);
  decal.renderOrder = 1;
  ctx.group.add(decal);

  // Pin-1 accent dot near the rim, aligned with the tab
  const dotMat = ctx.track(
    new THREE.MeshStandardMaterial({ color: accent, emissive: accent, emissiveIntensity: 0.45, roughness: 0.35, metalness: 0.2 }),
  );
  add(ctx.group, new THREE.CylinderGeometry(0.048, 0.048, 0.014, 20), dotMat, {
    pos: [Math.cos(a1) * 0.34, topY + 0.008, Math.sin(a1) * 0.34],
    cast: false,
  });

  // Leads (counter-clockwise from top view, starting at 150°)
  const gold = metalMat(METAL_GOLD, 0.28, 1.2);
  const hitGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.96, 8);
  for (let i = 0; i < n; i++) {
    const a = a1 - (i * Math.PI * 2) / n;
    const px = Math.cos(a) * 0.33;
    const pz = Math.sin(a) * 0.33;
    const lead = add(
      ctx.group,
      leadGeometry([v3(px, -0.02, pz), v3(px, floorY, pz)], { radius: 0.045, capEnd: true }),
      gold,
    );
    const rig = ctx.addPin(
      v3(Math.cos(a) * 0.98, floorY + 0.15, Math.sin(a) * 0.98),
      v3(px, floorY + 0.22, pz),
      0.6,
    );
    rig.add(lead);
    ctx.addHit(i, hitGeo, px, floorY + 0.6, pz);
  }

  return { cameraDir: v3(0.44, 0.52, 0.74), floorY };
}

/* ------------------------------------------------------------------ */
/* 11 · PCB module                                                     */
/* ------------------------------------------------------------------ */

function buildModule(ctx: BuildCtx, model: Model3D, plan: PinPlan): BuilderResult {
  const n = plan.count;
  const half = n / 2;
  const pitch = 0.5;
  const pcb = parseColor(model.bodyColor, '#1b4f9c');
  const pcbHex = hexOf(pcb);
  const accent = parseColor(model.accent, '#ee5b2b');
  const accentHex = hexOf(accent);
  const floorY = -1.25;

  const span = (half - 1) * pitch;
  const L = Math.max(3.0, span + 1.2);
  const D = 2.3;
  const pcbH = 0.09;
  const topY = pcbH / 2;
  const rowOff = 0.73;
  const icX = L * 0.25;
  const icW = 0.8;
  const icD = 0.62;

  // PCB slab
  add(ctx.group, new RoundedBoxGeometry(L, pcbH, D, 3, 0.025), plasticMat(pcb, 0.42, 0.3, 0.4));

  // Silkscreen + copper art texture
  const labelRegionA = -L / 2 + 0.3;
  const labelRegionB = icX - icW / 2 - 0.24;
  const labelCX = (labelRegionA + labelRegionB) / 2;
  const labelMaxW = Math.max(0.9, labelRegionB - labelRegionA);
  const xOfNear = (k: number) => -span / 2 + k * pitch;
  const xOfFar = (k: number) => span / 2 - k * pitch;

  const pads: { x: number; z: number; square?: boolean }[] = [];
  for (let i = 0; i < n; i++) {
    if (i < half) pads.push({ x: xOfNear(i), z: rowOff, square: i === 0 });
    else pads.push({ x: xOfFar(i - half), z: -rowOff });
  }

  const boardTex = makeModuleTexture({
    length: L,
    depth: D,
    pcb: pcbHex,
    accent: accentHex,
    label: model.label || 'MODULE',
    sub: `${plan.frame} · HEADER 2×${half}`,
    labelCX,
    labelMaxW,
    ic: { x: icX, z: 0, w: icW, d: icD },
    pads,
    rowOffset: rowOff,
    ...ctx.texOpts(),
  });
  const boardGeo = new THREE.PlaneGeometry(L, D);
  boardGeo.rotateX(-Math.PI / 2);
  const boardMesh = new THREE.Mesh(
    boardGeo,
    ctx.track(
      new THREE.MeshStandardMaterial({
        map: boardTex,
        roughness: 0.42,
        metalness: 0.14,
        envMapIntensity: 0.9,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      }),
    ),
  );
  boardMesh.position.set(0, topY + 0.0025, 0);
  boardMesh.receiveShadow = true;
  ctx.group.add(boardMesh);

  // Central IC package on the board
  add(ctx.group, new RoundedBoxGeometry(icW, 0.14, icD, 3, 0.03), plasticMat('#14171d', 0.45, 0.4, 0.3), {
    pos: [icX, topY + 0.072, 0],
  });
  const icInk = 'rgba(226,224,214,0.82)';
  const icTex = makeTextDecalTexture('IC1', { color: icInk, width: 384, height: 220, sizeRatio: 0.34, family: FONT_MONO, ...ctx.texOpts() });
  topDecal(ctx.group, icW * 0.74, icD * 0.74, icTex, icX + 0.02, topY + 0.144, 0);
  const icDimple = add(ctx.group, new THREE.CircleGeometry(0.035, 16), new THREE.MeshBasicMaterial({ color: 0x05080c }), {
    pos: [icX - icW * 0.3, topY + 0.145, icD * 0.28],
    rot: [-Math.PI / 2, 0, 0],
    cast: false,
    receive: false,
  });
  icDimple.renderOrder = 2;
  const icLeadGeo = new THREE.BoxGeometry(0.07, 0.035, 0.15);
  const icLeadMat = metalMat(METAL_TIN, 0.3, 1.1);
  for (let s = -1; s <= 1; s += 2) {
    for (let j = 0; j < 6; j++) {
      const lx = icX + (j - 2.5) * 0.11;
      add(ctx.group, icLeadGeo, icLeadMat, { pos: [lx, topY + 0.022, s * (icD / 2 + 0.055)], cast: false });
    }
  }

  // Header strips under the PCB
  const stripLen = span + 0.52;
  const stripGeo = new RoundedBoxGeometry(stripLen, 0.2, 0.24, 3, 0.035);
  const stripMat = plasticMat('#121418', 0.62, 0.15, 0.5);
  add(ctx.group, stripGeo, stripMat, { pos: [0, -pcbH / 2 - 0.1, rowOff] });
  add(ctx.group, stripGeo, stripMat, { pos: [0, -pcbH / 2 - 0.1, -rowOff] });

  // Pins: square posts down to the floor
  const postH = topY - floorY;
  const postGeo = new THREE.BoxGeometry(0.075, postH, 0.075);
  const gold = metalMat('#e7ba5c', 0.24, 1.25);
  const hitGeo = new THREE.BoxGeometry(0.17, 0.7, 0.17);

  for (let i = 0; i < n; i++) {
    const pad = pads[i];
    const post = add(ctx.group, postGeo, gold, { pos: [pad.x, (topY + floorY) / 2, pad.z] });
    // Keep the floating labels at board level just outside the front/back
    // edges; anchoring them at floor level made the far row project onto the
    // PCB and hide the silkscreen and IC. Adjacent labels alternate between
    // an inner and outer row so long header names (nCONFIG, VCCIO, …) never
    // collide on narrow screens.
    const rowIndex = i < half ? i : i - half;
    const anchorZ = Math.sign(pad.z) * (D / 2 + 0.34 + (rowIndex % 2) * 0.42);
    const rig = ctx.addPin(v3(pad.x, topY + 0.16, anchorZ), v3(pad.x, floorY + 0.22, pad.z), 0.56);
    rig.add(post);
    ctx.addHit(i, hitGeo, pad.x, floorY + 0.5, pad.z);
  }

  // Compensate for the extra label depth so the board keeps its size.
  return { cameraDir: v3(0.34, 0.82, 0.7), floorY, fitScale: 0.89 };
}

/* ------------------------------------------------------------------ */
/* Entry point                                                         */
/* ------------------------------------------------------------------ */

export function buildComponentModel(
  model: Model3D,
  plan: PinPlan,
  opts: { anisotropy?: number } = {},
): BuiltModel {
  const ctx = new BuildCtx(opts.anisotropy ?? 4);
  let result: BuilderResult;

  switch (model.kind) {
    case 'axial':
      result = buildAxial(ctx, model);
      break;
    case 'diode':
      result = buildDiode(ctx, model);
      break;
    case 'led':
      result = buildLed(ctx, model);
      break;
    case 'radial':
      if (plan.radialVariant === 'photodiode') result = buildPhotodiode(ctx, model);
      else if (plan.radialVariant === 'film') result = buildFilmCap(ctx, model);
      else result = buildElectrolytic(ctx, model);
      break;
    case 'to92':
      result = buildTo92(ctx, model);
      break;
    case 'to220':
      result = buildTo220(ctx, model);
      break;
    case 'dip':
      result = buildDip(ctx, model, plan);
      break;
    case 'crystal':
      result = buildCrystal(ctx, model);
      break;
    case 'sevenseg':
      result = buildSevenSeg(ctx, model);
      break;
    case 'can':
      result = buildCan(ctx, model, plan);
      break;
    case 'module':
      result = buildModule(ctx, model, plan);
      break;
    default:
      result = buildDip(ctx, model, plan);
  }

  return {
    group: ctx.group,
    pins: ctx.pins,
    hitMeshes: ctx.hitMeshes,
    cameraDir: result.cameraDir,
    floorY: result.floorY,
    fitScale: result.fitScale ?? 1,
    animate: result.animate,
    dispose: () => ctx.dispose(),
  };
}
