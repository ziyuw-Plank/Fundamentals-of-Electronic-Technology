import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { CSS2DObject, CSS2DRenderer } from 'three/addons/renderers/CSS2DRenderer.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { MousePointer2, Pause, Play, RotateCcw, X } from 'lucide-react';
import type { Model3D, Pin } from '../../types';
import { useLang } from '../../i18n/LanguageContext';
import { cn } from '../../lib/utils';
import { copy } from './copy';
import { resolvePinPlan } from './pinPlan';
import { buildComponentModel, type BuiltModel } from './modelBuilder';
import { makeTurntableTexture } from './textures';

export interface Component3DProps {
  model: Model3D;
  pins?: Pin[];
  className?: string;
}

/* ------------------------------------------------------------------ */
/* Floating pin-pill styles (Tailwind classes applied to CSS2D DOM)    */
/* ------------------------------------------------------------------ */

const LABEL_BASE =
  'inline-flex cursor-pointer select-none items-center justify-center whitespace-nowrap rounded-full border font-mono font-bold leading-none shadow-[0_2px_10px_rgba(0,0,0,0.45)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal/80';
const LABEL_NORMAL = 'h-[21px] min-w-[23px] px-[7px] text-[11px] tracking-tight';
const LABEL_COMPACT = 'h-[16px] min-w-[16px] px-[3px] text-[8.5px] tracking-tight';
const LABEL_IDLE =
  'border-white/25 bg-[#07131f]/85 text-paper/90 hover:border-signal/70 hover:bg-[#2a160d]/95 hover:text-signal-light';
const LABEL_HOVER =
  'border-signal/85 bg-[#31170c]/95 text-signal-light shadow-[0_0_0_3px_rgba(238,91,43,0.2),0_4px_16px_rgba(0,0,0,0.5)]';
const LABEL_SELECTED =
  'border-signal-light bg-signal text-[#1b0b04] shadow-[0_0_0_4px_rgba(238,91,43,0.24),0_4px_18px_rgba(238,91,43,0.5)]';

const TOOL_BTN =
  'relative inline-flex h-8 w-8 items-center justify-center rounded-xl transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal/70';

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

function initialAutoRotate(): boolean {
  // Start still so the package, silkscreen text and pin labels are always
  // presented in a predictable, upright reading orientation. Users can
  // start the turntable with the play button whenever they want.
  return false;
}

function webglAvailable(): boolean {
  try {
    const c = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (c.getContext('webgl2') || c.getContext('webgl') || c.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

function makeTexToPlain(tex: string): string {
  return tex
    .replace(/\\\\/g, ' ')
    .replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, '$1/$2')
    .replace(/\\mathrm\{([^{}]*)\}/g, '$1')
    .replace(/\\text\{([^{}]*)\}/g, '$1')
    .replace(/\\mathbf\{([^{}]*)\}/g, '$1')
    .replace(/\\prime/g, '′')
    .replace(/\\approx/g, '≈')
    .replace(/\\times/g, '×')
    .replace(/\\cdot/g, '·')
    .replace(/\\leq/g, '≤')
    .replace(/\\geq/g, '≥')
    .replace(/\\neq/g, '≠')
    .replace(/\\pm/g, '±')
    .replace(/\\to/g, '→')
    .replace(/\\infty/g, '∞')
    .replace(/\\Omega/g, 'Ω')
    .replace(/\\omega/g, 'ω')
    .replace(/\\mu/g, 'µ')
    .replace(/\\pi/g, 'π')
    .replace(/\\Delta/g, 'Δ')
    .replace(/\\Sigma/g, 'Σ')
    .replace(/\\beta/g, 'β')
    .replace(/\\alpha/g, 'α')
    .replace(/\\theta/g, 'θ')
    .replace(/\\sqrt\{([^{}]*)\}/g, '√($1)')
    .replace(/\\quad|\\,|\\;|\\!/g, ' ')
    .replace(/\\[a-zA-Z]+/g, '')
    .replace(/[{}]/g, '')
    .replace(/\^/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Converts inline `$...$` LaTeX fragments in role descriptions into readable plain text. */
function readableRole(text: string): string {
  return text
    .replace(/\$([^$]+)\$/g, (_m, tex: string) => makeTexToPlain(tex))
    .replace(/\s+/g, ' ')
    .trim();
}

interface ViewHandle {
  setAutoRotate(on: boolean): void;
  setPinState(hover: number | null, selected: number | null): void;
  resetView(): void;
}

interface ResetTween {
  t0: number;
  dur: number;
  fromPos: THREE.Vector3;
  toPos: THREE.Vector3;
  fromTarget: THREE.Vector3;
  toTarget: THREE.Vector3;
}

/* ------------------------------------------------------------------ */
/* Fallback illustration (no WebGL)                                    */
/* ------------------------------------------------------------------ */

function FallbackArt({ label, frame }: { label: string; frame: string }) {
  const text = label.length > 14 ? `${label.slice(0, 13)}…` : label;
  return (
    <svg width="250" height="168" viewBox="0 0 250 168" fill="none" aria-hidden="true" className="drop-shadow-[0_16px_30px_rgba(0,0,0,0.4)]">
      <defs>
        <linearGradient id="c3d-chip" x1="60" y1="30" x2="200" y2="140" gradientUnits="userSpaceOnUse">
          <stop stopColor="#173247" />
          <stop offset="1" stopColor="#0c1d2c" />
        </linearGradient>
      </defs>
      <circle cx="125" cy="84" r="78" stroke="rgba(125,190,220,0.18)" strokeDasharray="3 7" />
      <circle cx="125" cy="84" r="62" stroke="rgba(125,190,220,0.1)" />
      {Array.from({ length: 6 }).map((_, i) => {
        const y = 50 + i * 14;
        return (
          <g key={i} stroke="rgba(214,225,235,0.55)" strokeWidth="3.4" strokeLinecap="round">
            <line x1="46" y1={y} x2="70" y2={y} />
            <line x1="180" y1={y} x2="204" y2={y} />
          </g>
        );
      })}
      <rect x="70" y="34" width="110" height="100" rx="12" fill="url(#c3d-chip)" stroke="rgba(150,205,232,0.5)" strokeWidth="1.6" />
      <path d="M110 34a15 15 0 0 0 30 0" fill="#0a1622" stroke="rgba(150,205,232,0.5)" strokeWidth="1.6" />
      <circle cx="86" cy="50" r="3.4" fill="#ee5b2b" />
      <text x="125" y="84" textAnchor="middle" fill="#f4f0e6" fontFamily='"JetBrains Mono Variable", ui-monospace, monospace' fontSize="15" fontWeight="700">
        {text}
      </text>
      <text x="125" y="104" textAnchor="middle" fill="rgba(244,240,230,0.5)" fontFamily='"JetBrains Mono Variable", ui-monospace, monospace' fontSize="9" letterSpacing="1.6">
        {frame}
      </text>
      <path d="M188 128l10 6-10 6" stroke="#ee5b2b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

export default function Component3D({ model, pins, className }: Component3DProps) {
  const { lang, pick } = useLang();
  const plan = useMemo(() => resolvePinPlan(model, pins), [model, pins]);

  const planKey = useMemo(() => {
    const pinKey = plan.pins.map((p) => `${p.index}:${p.pill}:${p.name}:${p.logical?.name ?? ''}`).join('|');
    return JSON.stringify([
      model.kind,
      model.label,
      model.pins ?? null,
      model.bodyColor ?? null,
      model.accent ?? null,
      plan.count,
      plan.radialVariant,
      pinKey,
    ]);
  }, [model.kind, model.label, model.pins, model.bodyColor, model.accent, plan]);

  const stageRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const labelMountRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<ViewHandle | null>(null);
  const canvasElRef = useRef<HTMLCanvasElement | null>(null);
  const dataRef = useRef({ model, pins, plan, planKey });

  const autoRotateRef = useRef<boolean>(initialAutoRotate());
  const hoverRef = useRef<number | null>(null);
  const selectedRef = useRef<number | null>(null);
  const [hoverPin, setHoverPin] = useState<number | null>(null);
  const [selectedPin, setSelectedPin] = useState<number | null>(null);
  const [autoRotate, setAutoRotate] = useState<boolean>(autoRotateRef.current);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);

  // Keep the latest data available to the long-lived scene effect.
  useEffect(() => {
    dataRef.current = { model, pins, plan, planKey };
  });

  const hoverPinAt = useCallback((i: number | null) => {
    if (hoverRef.current === i) return;
    hoverRef.current = i;
    setHoverPin(i);
  }, []);

  const selectPin = useCallback((i: number | null) => {
    selectedRef.current = i;
    setSelectedPin(i);
  }, []);

  const togglePin = useCallback((i: number) => {
    const next = selectedRef.current === i ? null : i;
    selectedRef.current = next;
    setSelectedPin(next);
  }, []);

  const toggleAutoRotate = useCallback(() => {
    setAutoRotate((prev) => {
      const next = !prev;
      autoRotateRef.current = next;
      viewRef.current?.setAutoRotate(next);
      return next;
    });
  }, []);

  const handleReset = useCallback(() => {
    viewRef.current?.resetView();
  }, []);

  const handleClear = useCallback(() => {
    selectPin(null);
  }, [selectPin]);

  // Reset interaction state whenever the displayed component changes.
  useEffect(() => {
    hoverRef.current = null;
    selectedRef.current = null;
    setHoverPin(null);
    setSelectedPin(null);
    setReady(false);
    setFailed(false);
  }, [planKey]);

  useEffect(() => {
    viewRef.current?.setPinState(hoverPin, selectedPin);
  }, [hoverPin, selectedPin]);

  useEffect(() => {
    viewRef.current?.setAutoRotate(autoRotate);
  }, [autoRotate]);

  const ariaLabel = copy('ariaModel', lang, { label: model.label, frame: plan.frame });
  useEffect(() => {
    canvasElRef.current?.setAttribute('aria-label', ariaLabel);
  }, [ariaLabel]);

  /* ---------------------------------------------------------------- */
  /* Three.js lifecycle                                                */
  /* ---------------------------------------------------------------- */

  useEffect(() => {
    const stage = stageRef.current;
    const host = hostRef.current;
    const labelMount = labelMountRef.current;
    if (!stage || !host || !labelMount) return;
    const data = dataRef.current;

    let renderer: THREE.WebGLRenderer;
    try {
      if (!webglAvailable()) throw new Error('WebGL unavailable');
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      setFailed(true);
      setReady(false);
      return;
    }

    let disposed = false;
    let raf = 0;
    setFailed(false);
    setReady(false);

    canvasElRef.current = renderer.domElement;
    const canvas = renderer.domElement;
    canvas.style.cssText =
      'position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;outline:none;cursor:grab;';
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', copy('ariaModel', lang, { label: data.model.label, frame: data.plan.frame }));
    host.appendChild(canvas);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0x000000, 0);

    const labelRenderer = new CSS2DRenderer();
    labelRenderer.domElement.style.position = 'absolute';
    labelRenderer.domElement.style.left = '0';
    labelRenderer.domElement.style.top = '0';
    labelRenderer.domElement.style.pointerEvents = 'none';
    labelMount.appendChild(labelRenderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 4 / 3, 0.1, 120);
    scene.add(camera);

    // Image-based lighting from a neutral studio room.
    const pmrem = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    const envRT = pmrem.fromScene(room, 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.58;
    room.dispose();
    pmrem.dispose();

    // Lights
    const keyLight = new THREE.DirectionalLight(0xfff0dd, 2.5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.bias = -0.0004;
    keyLight.shadow.normalBias = 0.025;
    scene.add(keyLight);
    scene.add(keyLight.target);
    const rimLight = new THREE.DirectionalLight(0x83d2ff, 1.85);
    rimLight.position.set(-5.2, 4.2, -4.6);
    scene.add(rimLight);
    const fillLight = new THREE.DirectionalLight(0xff9c70, 0.8);
    fillLight.position.set(-4.2, 1.4, 5.2);
    scene.add(fillLight);
    const hemi = new THREE.HemisphereLight(0xd6e9ff, 0x0a1824, 0.5);
    scene.add(hemi);

    // Procedural component
    const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    const built: BuiltModel = buildComponentModel(data.model, data.plan, { anisotropy: maxAniso });
    scene.add(built.group);

    // Frame the package AND its floating pin labels.
    const bbox = new THREE.Box3().setFromObject(built.group);
    for (const p of built.pins) bbox.expandByPoint(p.anchor.clone().add(new THREE.Vector3(0, 0.16, 0)));
    bbox.expandByScalar(0.1);
    const sphere = bbox.getBoundingSphere(new THREE.Sphere());
    const target = sphere.center.clone();
    const fitRadius = Math.max(0.6, sphere.radius * built.fitScale);
    const baseDir = built.cameraDir.clone().normalize();

    const floorY = built.floorY;
    const discR = Math.max(1.75, fitRadius * 1.03);
    const discTex = makeTurntableTexture({ anisotropy: maxAniso });
    const discGeo = new THREE.PlaneGeometry(discR * 2, discR * 2);
    const discMat = new THREE.MeshBasicMaterial({ map: discTex, transparent: true, depthWrite: false, opacity: 0.96 });
    const disc = new THREE.Mesh(discGeo, discMat);
    disc.rotation.x = -Math.PI / 2;
    disc.position.set(target.x, floorY - 0.01, target.z);
    disc.renderOrder = 0;
    scene.add(disc);

    const shadowGeo = new THREE.CircleGeometry(discR * 0.985, 64);
    const shadowMat = new THREE.ShadowMaterial({ color: 0x02070e, opacity: 0.44, transparent: true });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(target.x, floorY - 0.002, target.z);
    shadowPlane.renderOrder = 1;
    scene.add(shadowPlane);

    // Key light + shadow frustum scaled to the package
    const lightDir = new THREE.Vector3(4.2, 7.6, 5.2).normalize();
    const lightDist = Math.max(11, fitRadius * 5.2);
    keyLight.position.copy(target).addScaledVector(lightDir, lightDist);
    keyLight.target.position.copy(target);
    const sc = keyLight.shadow.camera;
    const sb = fitRadius * 1.75 + 0.6;
    sc.left = -sb;
    sc.right = sb;
    sc.top = sb;
    sc.bottom = -sb;
    sc.near = Math.max(0.5, lightDist - fitRadius * 3.2);
    sc.far = lightDist + fitRadius * 3.2;
    sc.updateProjectionMatrix();
    keyLight.shadow.needsUpdate = true;

    // Camera fit
    const fitDistance = (radius: number, aspect: number): number => {
      const vFov = THREE.MathUtils.degToRad(camera.fov);
      const hFov = 2 * Math.atan(Math.tan(vFov / 2) * aspect);
      const fov = Math.max(0.2, Math.min(vFov, hFov));
      return (radius / Math.sin(fov / 2)) * 1.06;
    };
    const stageSize = () => ({
      w: Math.max(1, stage.clientWidth || 600),
      h: Math.max(1, stage.clientHeight || 450),
    });
    const viewAspect = stageSize().w / stageSize().h;
    let dist = fitDistance(fitRadius, viewAspect);
    camera.near = Math.max(0.05, dist * 0.02);
    camera.far = dist * 8 + 40;
    camera.aspect = viewAspect;
    camera.updateProjectionMatrix();
    camera.position.copy(target).addScaledVector(baseDir, dist);

    const controls = new OrbitControls(camera, canvas);
    controls.target.copy(target);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.enablePan = false;
    controls.rotateSpeed = 0.72;
    controls.zoomSpeed = 0.8;
    controls.autoRotate = false;
    controls.autoRotateSpeed = 1.45;
    controls.minDistance = dist * 0.46;
    controls.maxDistance = dist * 2.3;
    controls.minPolarAngle = 0.12;
    controls.maxPolarAngle = Math.PI / 2 - 0.03;
    controls.update(0);

    // Pin labels as DOM pills
    const labelEls: HTMLButtonElement[] = [];
    const labelObjs: CSS2DObject[] = [];
    const usesChips = data.plan.count <= 10;

    const paintLabels = (hover: number | null, selected: number | null) => {
      for (let i = 0; i < labelEls.length; i++) {
        const rp = data.plan.pins[i];
        const level = i === selected ? 2 : i === hover ? 1 : 0;
        labelEls[i].className = `${LABEL_BASE} ${rp?.compact ? LABEL_COMPACT : LABEL_NORMAL} ${
          level === 2 ? LABEL_SELECTED : level === 1 ? LABEL_HOVER : LABEL_IDLE
        }`;
        labelEls[i].setAttribute('aria-pressed', i === selected ? 'true' : 'false');
        labelEls[i].dataset.state = level === 2 ? 'selected' : level === 1 ? 'hover' : 'idle';
      }
    };

    data.plan.pins.forEach((rp, i) => {
      const pin = built.pins[i];
      if (!pin) return;
      const el = document.createElement('button');
      el.type = 'button';
      el.textContent = rp.pill;
      el.tabIndex = usesChips ? -1 : 0;
      el.dataset.pin = String(i);
      el.setAttribute('aria-label', `${copy('pin', lang, { n: rp.number })} · ${rp.name}`);
      el.className = `${LABEL_BASE} ${rp.compact ? LABEL_COMPACT : LABEL_NORMAL} ${LABEL_IDLE}`;
      const idx = i;
      el.addEventListener('pointerenter', () => {
        if (!dragging) hoverPinAt(idx);
      });
      el.addEventListener('pointerleave', () => {
        if (hoverRef.current === idx) hoverPinAt(null);
      });
      el.addEventListener('focus', () => hoverPinAt(idx));
      el.addEventListener('blur', () => {
        if (hoverRef.current === idx) hoverPinAt(null);
      });
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        togglePin(idx);
      });
      el.addEventListener('pointerdown', (e) => e.stopPropagation());
      const obj = new CSS2DObject(el);
      obj.position.copy(pin.anchor);
      obj.center.set(0.5, 0.5);
      scene.add(obj);
      labelEls.push(el);
      labelObjs.push(obj);
    });

    // Interaction state
    const raycaster = new THREE.Raycaster();
    const ndc = new THREE.Vector2();
    const reducedMotion = (() => {
      try {
        return typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      } catch {
        return false;
      }
    })();

    let dragging = false;
    let downX = 0;
    let downY = 0;
    let downT = 0;
    let downId = -1;
    let userInteracted = false;
    let tween: ResetTween | null = null;
    let autoRotateWanted = autoRotateRef.current;

    const pickPin = (clientX: number, clientY: number): number | null => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width < 1 || rect.height < 1) return null;
      ndc.set(((clientX - rect.left) / rect.width) * 2 - 1, -((clientY - rect.top) / rect.height) * 2 + 1);
      raycaster.setFromCamera(ndc, camera);
      const hits = raycaster.intersectObjects(built.hitMeshes, false);
      for (const h of hits) {
        const p = h.object.userData.pin;
        if (typeof p === 'number') return p;
      }
      return null;
    };

    const applyPinVisuals = (hover: number | null, selected: number | null) => {
      for (let i = 0; i < built.pins.length; i++) {
        built.pins[i].setLevel(i === selected ? 2 : i === hover ? 1 : 0);
      }
      paintLabels(hover, selected);
    };

    const desiredAutoRotate = (): boolean =>
      autoRotateWanted && hoverRef.current === null && selectedRef.current === null && !dragging && tween === null;

    const onPointerMove = (e: PointerEvent) => {
      if (dragging) return;
      const p = pickPin(e.clientX, e.clientY);
      if (p !== hoverRef.current) hoverPinAt(p);
      canvas.style.cursor = p !== null ? 'pointer' : 'grab';
    };
    const onPointerLeave = () => {
      if (!dragging && hoverRef.current !== null) hoverPinAt(null);
      if (!dragging) canvas.style.cursor = 'grab';
    };
    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      downX = e.clientX;
      downY = e.clientY;
      downT = performance.now();
      downId = e.pointerId;
      tween = null;
    };
    const onPointerUp = (e: PointerEvent) => {
      if (e.pointerId !== downId) return;
      const wasDragging = dragging;
      dragging = false;
      downId = -1;
      if (!wasDragging) return;
      const moved = Math.hypot(e.clientX - downX, e.clientY - downY);
      const elapsed = performance.now() - downT;
      const p = pickPin(e.clientX, e.clientY);
      if (moved < 6 && elapsed < 600) {
        if (p !== null) {
          togglePin(p);
          hoverPinAt(p);
        } else {
          selectPin(null);
        }
      } else if (p !== hoverRef.current) {
        hoverPinAt(p);
      }
      canvas.style.cursor = p !== null ? 'pointer' : 'grab';
    };
    const onPointerCancel = () => {
      dragging = false;
      downId = -1;
    };
    const onWheel = () => {
      userInteracted = true;
      tween = null;
    };
    const onControlStart = () => {
      dragging = true;
      userInteracted = true;
      tween = null;
    };
    const onControlEnd = () => {
      dragging = false;
    };

    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerleave', onPointerLeave);
    canvas.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerCancel);
    canvas.addEventListener('wheel', onWheel, { passive: true });
    controls.addEventListener('start', onControlStart);
    controls.addEventListener('end', onControlEnd);

    // Resize handling
    const applySize = (refit: boolean) => {
      const { w, h } = stageSize();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);
      labelRenderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      if (refit) {
        dist = fitDistance(fitRadius, camera.aspect);
        camera.position.copy(target).addScaledVector(baseDir, dist);
        controls.target.copy(target);
        controls.minDistance = dist * 0.46;
        controls.maxDistance = dist * 2.3;
        camera.near = Math.max(0.05, dist * 0.02);
        camera.far = dist * 8 + 40;
        camera.updateProjectionMatrix();
        controls.update(0);
      }
    };
    applySize(true);

    const ro = new ResizeObserver(() => {
      const refit = !userInteracted && tween === null;
      applySize(refit);
    });
    ro.observe(stage);

    const resetView = () => {
      const { w, h } = stageSize();
      const d = fitDistance(fitRadius, w / h);
      tween = {
        t0: performance.now(),
        dur: 620,
        fromPos: camera.position.clone(),
        toPos: target.clone().addScaledVector(baseDir, d),
        fromTarget: controls.target.clone(),
        toTarget: target.clone(),
      };
      controls.autoRotate = false;
    };

    viewRef.current = {
      setAutoRotate(on: boolean) {
        autoRotateWanted = on;
      },
      setPinState(hover: number | null, selected: number | null) {
        applyPinVisuals(hover, selected);
      },
      resetView,
    };
    applyPinVisuals(hoverRef.current, selectedRef.current);

    // First synchronous paint so the canvas appears already composed.
    renderer.render(scene, camera);
    labelRenderer.render(scene, camera);

    let last = performance.now();
    let elapsed = 0;
    let shown = false;

    const frame = (now: number) => {
      if (disposed) return;
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;
      elapsed += dt;

      if (tween) {
        const k = Math.min(1, Math.max(0, (now - tween.t0) / tween.dur));
        const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
        camera.position.lerpVectors(tween.fromPos, tween.toPos, e);
        controls.target.lerpVectors(tween.fromTarget, tween.toTarget, e);
        if (k >= 1) {
          tween = null;
          userInteracted = false;
        }
      }

      controls.autoRotate = desiredAutoRotate();
      controls.update(dt);
      if (built.animate) built.animate(elapsed, reducedMotion);

      renderer.render(scene, camera);
      labelRenderer.render(scene, camera);

      if (!shown) {
        shown = true;
        canvas.style.opacity = '1';
        setReady(true);
      }
    };
    canvas.style.opacity = '0';
    canvas.style.transition = 'opacity 420ms ease';
    raf = requestAnimationFrame(frame);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      canvas.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerCancel);
      canvas.removeEventListener('wheel', onWheel);
      controls.removeEventListener('start', onControlStart);
      controls.removeEventListener('end', onControlEnd);
      viewRef.current = null;
      if (canvasElRef.current === canvas) canvasElRef.current = null;

      // Remove CSS2D label objects (each removes its DOM element) and any stragglers.
      for (const obj of labelObjs) scene.remove(obj);
      for (const el of labelEls) {
        if (el.parentNode) el.parentNode.removeChild(el);
      }
      labelRenderer.domElement.remove();

      scene.remove(built.group);
      built.dispose();
      scene.remove(disc);
      scene.remove(shadowPlane);
      discGeo.dispose();
      discMat.dispose();
      discTex.dispose();
      shadowGeo.dispose();
      shadowMat.dispose();
      envRT.dispose();
      scene.environment = null;
      controls.dispose();
      renderer.dispose();
      try {
        renderer.forceContextLoss();
      } catch {
        /* ignore */
      }
      if (canvas.parentNode === host) host.removeChild(canvas);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [planKey]);

  /* ---------------------------------------------------------------- */
  /* Derived UI state                                                  */
  /* ---------------------------------------------------------------- */

  const activeIndex = hoverPin ?? selectedPin;
  const activePin = activeIndex !== null ? plan.pins[activeIndex] ?? null : null;
  const activeSelected = activePin !== null && selectedPin === activePin.index;
  const showChips = plan.count <= 10;
  const rotationPaused = autoRotate && (hoverPin !== null || selectedPin !== null);
  const isDip = plan.kind === 'dip';

  const autoLabel = rotationPaused
    ? copy('autoPaused', lang)
    : autoRotate
      ? copy('autoOn', lang)
      : copy('autoOff', lang);

  return (
    <div
      ref={stageRef}
      className={cn(
        'relative isolate aspect-[4/3] min-h-[340px] w-full select-none overflow-hidden rounded-[1.25rem] font-sans text-paper-50',
        className,
      )}
      style={{
        backgroundColor: '#0a1622',
        backgroundImage: [
          'radial-gradient(ellipse 70% 55% at 74% 14%, rgba(238,91,43,0.16), transparent 62%)',
          'radial-gradient(ellipse 62% 62% at 16% 88%, rgba(11,125,121,0.28), transparent 64%)',
          'radial-gradient(ellipse 95% 85% at 50% 44%, rgba(30,74,108,0.46), transparent 74%)',
          'linear-gradient(to right, rgba(126,190,222,0.07) 1px, transparent 1px)',
          'linear-gradient(to bottom, rgba(126,190,222,0.07) 1px, transparent 1px)',
          'linear-gradient(to right, rgba(126,190,222,0.032) 1px, transparent 1px)',
          'linear-gradient(to bottom, rgba(126,190,222,0.032) 1px, transparent 1px)',
        ].join(', '),
        backgroundSize: '100% 100%, 100% 100%, 100% 100%, 32px 32px, 32px 32px, 8px 8px, 8px 8px',
      }}
    >
      {/* WebGL canvas host */}
      <div ref={hostRef} className="absolute inset-0 z-0" />
      {/* CSS2D pin labels */}
      <div ref={labelMountRef} className="pointer-events-none absolute inset-0 z-10 overflow-hidden" />

      {/* Vignette + edge finishes */}
      <div
        className="pointer-events-none absolute inset-0 z-[5]"
        style={{
          background:
            'radial-gradient(ellipse at 50% 46%, transparent 48%, rgba(4,11,19,0.42) 86%, rgba(3,9,16,0.72) 100%)',
        }}
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[6] h-24 bg-gradient-to-b from-[#050e17]/65 via-[#050e17]/15 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[6] h-28 bg-gradient-to-t from-[#050e17]/70 via-[#050e17]/20 to-transparent" />

      {/* Blueprint corner ticks */}
      <div className="pointer-events-none absolute inset-2.5 z-[7]">
        <span className="absolute left-0 top-0 h-3.5 w-3.5 rounded-tl border-l border-t border-paper/25" />
        <span className="absolute right-0 top-0 h-3.5 w-3.5 rounded-tr border-r border-t border-paper/25" />
        <span className="absolute bottom-0 left-0 h-3.5 w-3.5 rounded-bl border-b border-l border-paper/25" />
        <span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-br border-b border-r border-paper/25" />
      </div>

      {/* WebGL fallback */}
      {failed && (
        <div
          className={cn(
            'absolute inset-0 z-[8] flex flex-col items-center justify-center gap-4 px-6 text-center',
            showChips ? 'pb-20' : 'pb-12',
          )}
        >
          <div className="absolute h-56 w-56 rounded-full bg-current/10 blur-3xl" aria-hidden="true" />
          <FallbackArt label={model.label} frame={plan.frame} />
          <div className="relative max-w-sm">
            <p className="font-display text-[15px] font-semibold text-paper-50">{copy('webglTitle', lang)}</p>
            <p className="mt-1.5 text-[12px] leading-relaxed text-paper/60">{copy('webglDesc', lang)}</p>
          </div>
        </div>
      )}

      {/* Fade-in veil while the scene warms up */}
      {!failed && !ready && (
        <div className="pointer-events-none absolute inset-0 z-[8] flex items-center justify-center">
          <span className="flex items-center gap-2 rounded-full border border-white/10 bg-[#06111c]/70 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-paper/55 backdrop-blur">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-signal" />
            3D
          </span>
        </div>
      )}

      {/* Top-left badge */}
      <div className="pointer-events-none absolute left-3 top-3 z-20 flex max-w-[calc(100%-7.5rem)] items-center gap-1.5">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#06111c]/72 px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-paper/90 shadow-[0_4px_16px_rgba(0,0,0,0.3)] backdrop-blur-md">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-50 [animation-duration:2.6s]" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-signal" />
          </span>
          3D
        </span>
        <span className="truncate rounded-full border border-white/10 bg-[#06111c]/55 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-paper/65 backdrop-blur-md">
          {plan.frame}
        </span>
      </div>

      {/* Top-right toolbar */}
      {!failed && (
        <div className="absolute right-3 top-3 z-20 flex items-center gap-1 rounded-2xl border border-white/10 bg-[#06111c]/68 p-1 shadow-[0_8px_24px_rgba(0,0,0,0.35)] backdrop-blur-md">
          <button
            type="button"
            onClick={toggleAutoRotate}
            aria-pressed={autoRotate}
            aria-label={autoLabel}
            title={autoLabel}
            className={cn(
              TOOL_BTN,
              autoRotate
                ? 'bg-signal/15 text-signal-light hover:bg-signal/25'
                : 'text-paper/70 hover:bg-white/10 hover:text-paper',
            )}
          >
            {autoRotate ? <Pause className="h-3.5 w-3.5" strokeWidth={2.4} /> : <Play className="ml-0.5 h-3.5 w-3.5" strokeWidth={2.4} />}
            {rotationPaused && (
              <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-signal shadow-[0_0_6px_rgba(238,91,43,0.9)]" />
            )}
          </button>
          <button
            type="button"
            onClick={handleReset}
            aria-label={copy('reset', lang)}
            title={copy('reset', lang)}
            className={cn(TOOL_BTN, 'text-paper/70 hover:bg-white/10 hover:text-paper')}
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={2.3} />
          </button>
        </div>
      )}

      {/* Bottom overlays: hint (no chips), pin chips, info card */}
      <div className="pointer-events-none absolute inset-x-3 bottom-3 z-20 flex flex-col gap-2">
        {!showChips && !failed && (
          <div className="flex items-center gap-1.5 self-start rounded-full border border-white/10 bg-[#06111c]/55 px-2.5 py-1 text-[10.5px] font-medium text-paper/60 backdrop-blur-md">
            <MousePointer2 className="h-3 w-3 text-current-light" strokeWidth={2.2} />
            {copy('hint', lang)}
          </div>
        )}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          {showChips && (
            <div
              className={cn(
                'pointer-events-auto flex max-w-full items-center gap-1 self-start overflow-x-auto rounded-2xl border border-white/10 bg-[#06111c]/68 p-1.5 shadow-[0_10px_28px_rgba(0,0,0,0.4)] backdrop-blur-md [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
                'sm:max-w-[calc(100%-266px)]',
              )}
            >
              {plan.pins.map((rp) => {
                const selected = selectedPin === rp.index;
                const active = hoverPin === rp.index;
                const main = isDip ? rp.pill : rp.name;
                return (
                  <button
                    key={rp.index}
                    type="button"
                    onPointerEnter={(e) => {
                      if (e.pointerType !== 'touch') hoverPinAt(rp.index);
                    }}
                    onPointerLeave={(e) => {
                      if (e.pointerType !== 'touch' && hoverRef.current === rp.index) hoverPinAt(null);
                    }}
                    onFocus={() => hoverPinAt(rp.index)}
                    onBlur={() => {
                      if (hoverRef.current === rp.index) hoverPinAt(null);
                    }}
                    onClick={() => togglePin(rp.index)}
                    aria-pressed={selected}
                    aria-label={`${copy('pin', lang, { n: rp.number })}: ${rp.name}`}
                    className={cn(
                      'inline-flex h-7 shrink-0 items-center gap-1 rounded-full border px-2.5 font-mono text-[11px] font-bold leading-none transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal/70',
                      selected
                        ? 'border-signal bg-signal text-[#1b0b04] shadow-[0_0_16px_rgba(238,91,43,0.45)]'
                        : active
                          ? 'border-signal/70 bg-signal/20 text-signal-light'
                          : 'border-white/10 bg-white/[0.06] text-paper/80 hover:border-signal/60 hover:bg-signal/15 hover:text-signal-light',
                    )}
                  >
                    <span className="max-w-[7.5rem] truncate">{main}</span>
                    {rp.chipSub && (
                      <span
                        className={cn(
                          'text-[9px] font-semibold tracking-wide',
                          selected ? 'text-[#1b0b04]/70' : 'text-paper/50',
                        )}
                      >
                        {rp.chipSub}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {activePin && (
            <div
              role="status"
              aria-live="polite"
              className="pointer-events-auto relative ml-auto w-full animate-fade-up overflow-hidden rounded-2xl border border-white/12 bg-[#06111c]/88 p-3 pl-4 shadow-[0_18px_44px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:w-[252px]"
            >
              <span className="absolute inset-y-3 left-0 w-[3px] rounded-r-full bg-signal shadow-[0_0_12px_rgba(238,91,43,0.85)]" />
              {activeSelected && (
                <button
                  type="button"
                  onClick={handleClear}
                  aria-label={copy('clearPin', lang)}
                  title={copy('clearPin', lang)}
                  className="absolute right-2 top-2 inline-flex h-6 w-6 items-center justify-center rounded-full text-paper/50 transition-colors hover:bg-white/10 hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal/70"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
              <div className="flex items-center gap-1.5">
                <span className="rounded-md bg-signal/15 px-1.5 py-0.5 font-mono text-[9.5px] font-bold uppercase tracking-[0.14em] text-signal-light">
                  {copy('pin', lang, { n: String(activePin.number).padStart(2, '0') })}
                </span>
                {activePin.logical && isDip && (
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-paper/40">GND / VCC / I/O</span>
                )}
              </div>
              <p className="mt-1.5 truncate pr-6 font-display text-[17px] font-bold leading-tight text-paper-50">
                {activePin.name}
              </p>
              <p className="mt-1 line-clamp-4 text-[12px] leading-relaxed text-paper/72">
                {readableRole(pick(activePin.logical ? activePin.logical.role : activePin.defaultRole))}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
