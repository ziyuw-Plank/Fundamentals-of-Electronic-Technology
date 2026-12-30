import * as THREE from 'three';

export const FONT_MONO =
  '"JetBrains Mono Variable", "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
export const FONT_SANS =
  '"Space Grotesk Variable", "Noto Sans SC Variable", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", ui-sans-serif, system-ui, sans-serif';

export interface TexOptions {
  anisotropy?: number;
}

/* ------------------------------------------------------------------ */
/* Colour helpers                                                      */
/* ------------------------------------------------------------------ */

export function withAlpha(color: string, alpha: number): string {
  try {
    const c = new THREE.Color(color);
    const hex = c.getHexString();
    const n = parseInt(hex, 16);
    return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${alpha})`;
  } catch {
    return color;
  }
}

export function mixHex(a: string, b: string, t: number): string {
  try {
    const ca = new THREE.Color(a);
    const cb = new THREE.Color(b);
    ca.lerp(cb, t);
    return `#${ca.getHexString()}`;
  } catch {
    return a;
  }
}

export function isLightColor(color: string, threshold = 0.6): boolean {
  try {
    const c = new THREE.Color(color);
    const hex = c.getHexString();
    const n = parseInt(hex, 16);
    const r = (n >> 16) & 255;
    const g = (n >> 8) & 255;
    const b = n & 255;
    return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > threshold;
  } catch {
    return false;
  }
}

/* ------------------------------------------------------------------ */
/* Canvas helpers                                                      */
/* ------------------------------------------------------------------ */

export function makeTexture(
  w: number,
  h: number,
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void,
  opts: TexOptions = {},
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.save();
    draw(ctx, w, h);
    ctx.restore();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = opts.anisotropy ?? 4;
  tex.needsUpdate = true;
  return tex;
}

export function setFont(ctx: CanvasRenderingContext2D, weight: number | string, size: number, family: string): void {
  ctx.font = `${weight} ${Math.max(1, Math.round(size))}px ${family}`;
}

/** Shrinks a font size until `text` fits `maxWidth`. Returns the final size. */
export function fitFontSize(
  ctx: CanvasRenderingContext2D,
  text: string,
  o: { weight?: number | string; family: string; maxWidth: number; size: number; minSize?: number },
): number {
  const weight = o.weight ?? 700;
  const min = o.minSize ?? 8;
  let size = o.size;
  setFont(ctx, weight, size, o.family);
  let guard = 0;
  while (size > min && ctx.measureText(text).width > o.maxWidth && guard < 120) {
    size = Math.max(min, size - Math.max(1, o.size * 0.035));
    setFont(ctx, weight, size, o.family);
    guard += 1;
  }
  return size;
}

/** Greedy word (or character, for CJK) wrap into at most `maxLines` lines. */
export function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number, maxLines = 2): string[] {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (!clean) return [];
  if (ctx.measureText(clean).width <= maxWidth || maxLines <= 1) return [clean];
  const hasSpaces = clean.includes(' ');
  const tokens = hasSpaces ? clean.split(' ') : Array.from(clean);
  const joiner = hasSpaces ? ' ' : '';
  const lines: string[] = [];
  let cur = '';
  for (let i = 0; i < tokens.length; i++) {
    const tk = tokens[i];
    const next = cur ? `${cur}${joiner}${tk}` : tk;
    if (cur && ctx.measureText(next).width > maxWidth && lines.length < maxLines - 1) {
      lines.push(cur);
      cur = tk;
    } else {
      cur = next;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

function roundRectPath(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number): void {
  const rr = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.lineTo(x + w - rr, y);
  ctx.arcTo(x + w, y, x + w, y + rr, rr);
  ctx.lineTo(x + w, y + h - rr);
  ctx.arcTo(x + w, y + h, x + w - rr, y + h, rr);
  ctx.lineTo(x + rr, y + h);
  ctx.arcTo(x, y + h, x, y + h - rr, rr);
  ctx.lineTo(x, y + rr);
  ctx.arcTo(x, y, x + rr, y, rr);
  ctx.closePath();
}

/* ------------------------------------------------------------------ */
/* DIP laser marking                                                   */
/* ------------------------------------------------------------------ */

export function makeDipLabelTexture(
  label: string,
  frame: string,
  accent: string,
  planeAspect: number,
  opts: TexOptions = {},
): THREE.CanvasTexture {
  const W = 1024;
  const H = Math.round(Math.max(230, Math.min(720, W / Math.max(0.6, planeAspect))));
  return makeTexture(
    W,
    H,
    (ctx) => {
      const text = (label || 'IC').trim();
      const mainColor = 'rgba(236,232,219,0.93)';
      const maxW = W * 0.84;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const singleSize = fitFontSize(ctx, text, {
        weight: 700,
        family: FONT_SANS,
        maxWidth: maxW,
        size: H * 0.37,
        minSize: H * 0.2,
      });
      const singleFits = ctx.measureText(text).width <= maxW;

      let frameY: number;
      if (singleFits) {
        setFont(ctx, 700, singleSize, FONT_SANS);
        ctx.fillStyle = mainColor;
        ctx.fillText(text, W * 0.5, H * 0.41);
        frameY = H * 0.8;
      } else {
        const size2 = H * 0.225;
        setFont(ctx, 700, size2, FONT_SANS);
        const lines = wrapLines(ctx, text, maxW, 2).slice(0, 2);
        let widest = 0;
        for (const l of lines) widest = Math.max(widest, ctx.measureText(l).width);
        const scale = widest > maxW ? maxW / widest : 1;
        const fs = size2 * scale;
        setFont(ctx, 700, fs, FONT_SANS);
        ctx.fillStyle = mainColor;
        const lineH = fs * 1.12;
        lines.forEach((l, i) => ctx.fillText(l, W * 0.5, H * 0.36 + (i - (lines.length - 1) / 2) * lineH));
        frameY = H * 0.84;
      }

      // Frame code flanked by hairlines in the accent colour.
      const secSize = Math.max(18, H * 0.105);
      setFont(ctx, 700, secSize, FONT_MONO);
      ctx.fillStyle = withAlpha(accent, 0.95);
      ctx.fillText(frame, W * 0.5, frameY);
      const fw = ctx.measureText(frame).width;
      const gap = secSize * 0.85;
      const lineLen = Math.min(W * 0.15, Math.max(36, (maxW - fw) * 0.3));
      ctx.strokeStyle = withAlpha(accent, 0.5);
      ctx.lineWidth = Math.max(2, secSize * 0.085);
      ctx.lineCap = 'round';
      const start = fw / 2 + gap;
      ctx.beginPath();
      ctx.moveTo(W * 0.5 - start - lineLen, frameY);
      ctx.lineTo(W * 0.5 - start, frameY);
      ctx.moveTo(W * 0.5 + start, frameY);
      ctx.lineTo(W * 0.5 + start + lineLen, frameY);
      ctx.stroke();

      // Pin-1 marker at bottom-left in top view (world: −X, +Z, bottom row).
      // Keep it legible on long packages whose canvas height is small.
      const mx = W * 0.03;
      const ms = Math.max(16, H * 0.085, W * 0.026);
      const my = H * 0.925 - ms;
      ctx.fillStyle = withAlpha(accent, 0.95);
      ctx.beginPath();
      ctx.moveTo(mx, my);
      ctx.lineTo(mx, my + ms);
      ctx.lineTo(mx + ms * 0.95, my + ms / 2);
      ctx.closePath();
      ctx.fill();
    },
    opts,
  );
}

/* ------------------------------------------------------------------ */
/* Electrolytic capacitor sleeve                                       */
/* ------------------------------------------------------------------ */

export interface SleeveTextureOptions extends TexOptions {
  base: string;
  stripe: string;
  capText: string;
  voltText: string;
  tempText: string;
}

/**
 * Cylindrical UV layout: u wraps around the can (u = 0 faces +Z, u = 0.25 faces
 * +X where the negative stripe and lead sit), v runs from top (canvas top) to
 * bottom. Text is drawn across the u = 1 seam on the front face, three times so
 * the wrap is seamless.
 */
export function makeSleeveTexture(o: SleeveTextureOptions): THREE.CanvasTexture {
  const W = 1024;
  const H = 512;
  return makeTexture(
    W,
    H,
    (ctx) => {
      // Sleeve base with a soft cylindrical shading pass.
      ctx.fillStyle = o.base;
      ctx.fillRect(0, 0, W, H);
      const grad = ctx.createLinearGradient(0, 0, 0, H);
      grad.addColorStop(0, 'rgba(255,255,255,0.14)');
      grad.addColorStop(0.22, 'rgba(255,255,255,0.03)');
      grad.addColorStop(0.62, 'rgba(0,0,0,0.02)');
      grad.addColorStop(1, 'rgba(0,0,0,0.28)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      // Polarity stripe (negative side) centred on u = 0.25.
      const sx0 = W * 0.185;
      const sx1 = W * 0.315;
      ctx.fillStyle = o.stripe;
      ctx.fillRect(sx0, 0, sx1 - sx0, H);
      const stripeGrad = ctx.createLinearGradient(0, 0, 0, H);
      stripeGrad.addColorStop(0, 'rgba(255,255,255,0.18)');
      stripeGrad.addColorStop(0.35, 'rgba(255,255,255,0)');
      stripeGrad.addColorStop(1, 'rgba(0,0,0,0.2)');
      ctx.fillStyle = stripeGrad;
      ctx.fillRect(sx0, 0, sx1 - sx0, H);
      // Thin dark edges to seat the stripe on the sleeve.
      ctx.fillStyle = 'rgba(0,0,0,0.16)';
      ctx.fillRect(sx0, 0, 3, H);
      ctx.fillRect(sx1 - 3, 0, 3, H);

      const stripeLight = isLightColor(o.stripe, 0.62);
      const minusInk = stripeLight ? withAlpha(mixHex(o.base, '#000000', 0.25), 0.88) : 'rgba(255,255,255,0.9)';
      ctx.fillStyle = minusInk;
      const barW = 48;
      const barH = 10;
      const stripeCx = (sx0 + sx1) / 2;
      for (let i = 0; i < 7; i++) {
        const y = H * 0.09 + i * H * 0.128;
        roundRectPath(ctx, stripeCx - barW / 2, y, barW, barH, 5);
        ctx.fill();
      }

      const baseLight = isLightColor(o.base, 0.6);
      const ink = baseLight ? 'rgba(15,25,38,0.92)' : 'rgba(244,247,250,0.94)';
      const inkSoft = baseLight ? 'rgba(15,25,38,0.68)' : 'rgba(244,247,250,0.72)';

      // "+" polarity mark near u = 0.75 (positive lead side).
      const plusX = W * 0.75;
      const plusY = H * 0.155;
      ctx.fillStyle = ink;
      roundRectPath(ctx, plusX - 34, plusY - 6, 68, 12, 6);
      ctx.fill();
      roundRectPath(ctx, plusX - 6, plusY - 34, 12, 68, 6);
      ctx.fill();

      // Main printed ratings, wrapped across the seam on the front face.
      const cx = W * 0.975;
      const maxW = W * 0.305;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const capSize = fitFontSize(ctx, o.capText, {
        weight: 700,
        family: FONT_SANS,
        maxWidth: maxW,
        size: H * 0.175,
        minSize: H * 0.09,
      });
      const drawWrapped = (fn: (dx: number) => void) => {
        fn(-W);
        fn(0);
        fn(W);
      };
      ctx.fillStyle = ink;
      drawWrapped((dx) => {
        setFont(ctx, 700, capSize, FONT_SANS);
        ctx.fillText(o.capText, cx + dx, H * 0.33);
      });
      const voltSize = fitFontSize(ctx, o.voltText, {
        weight: 600,
        family: FONT_SANS,
        maxWidth: maxW * 0.8,
        size: H * 0.115,
        minSize: H * 0.07,
      });
      ctx.fillStyle = ink;
      drawWrapped((dx) => {
        setFont(ctx, 600, voltSize, FONT_SANS);
        ctx.fillText(o.voltText, cx + dx, H * 0.495);
      });
      ctx.fillStyle = withAlpha(o.stripe, 0.9);
      drawWrapped((dx) => {
        roundRectPath(ctx, cx + dx - 46, H * 0.575, 92, 5, 2.5);
        ctx.fill();
      });
      ctx.fillStyle = inkSoft;
      drawWrapped((dx) => {
        setFont(ctx, 600, H * 0.058, FONT_MONO);
        ctx.fillText(o.tempText, cx + dx, H * 0.655);
      });
      ctx.fillStyle = inkSoft;
      drawWrapped((dx) => {
        setFont(ctx, 700, H * 0.05, FONT_MONO);
        ctx.fillText('LOW ESR', cx + dx, H * 0.735);
      });
    },
    o,
  );
}

/* ------------------------------------------------------------------ */
/* Turntable / blueprint dial                                          */
/* ------------------------------------------------------------------ */

export function makeTurntableTexture(opts: TexOptions = {}): THREE.CanvasTexture {
  const S = 1024;
  return makeTexture(
    S,
    S,
    (ctx) => {
      const c = S / 2;
      const R = S * 0.486;

      // Translucent dial plate
      const plate = ctx.createRadialGradient(c, c, R * 0.05, c, c, R);
      plate.addColorStop(0, 'rgba(22,50,74,0.92)');
      plate.addColorStop(0.52, 'rgba(14,35,54,0.86)');
      plate.addColorStop(0.86, 'rgba(10,26,41,0.6)');
      plate.addColorStop(0.985, 'rgba(8,21,34,0.22)');
      plate.addColorStop(1, 'rgba(8,21,34,0)');
      ctx.fillStyle = plate;
      ctx.beginPath();
      ctx.arc(c, c, R, 0, Math.PI * 2);
      ctx.fill();

      // Warm centre blush to echo the signal-orange accent
      const blush = ctx.createRadialGradient(c, c, 0, c, c, R * 0.62);
      blush.addColorStop(0, 'rgba(238,91,43,0.1)');
      blush.addColorStop(0.55, 'rgba(11,125,121,0.06)');
      blush.addColorStop(1, 'rgba(11,125,121,0)');
      ctx.fillStyle = blush;
      ctx.beginPath();
      ctx.arc(c, c, R * 0.62, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.beginPath();
      ctx.arc(c, c, R, 0, Math.PI * 2);
      ctx.clip();

      // Concentric rings
      const ring = (r: number, color: string, lw: number, dash: number[] = []) => {
        ctx.save();
        ctx.strokeStyle = color;
        ctx.lineWidth = lw;
        ctx.setLineDash(dash);
        ctx.beginPath();
        ctx.arc(c, c, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      };
      ring(R * 0.992, 'rgba(148,210,240,0.42)', 2.6);
      ring(R * 0.925, 'rgba(148,210,240,0.16)', 1.5);
      ring(R * 0.868, 'rgba(148,210,240,0.26)', 2, [3, 11]);
      ring(R * 0.56, 'rgba(148,210,240,0.1)', 1.4);
      ring(R * 0.2, 'rgba(148,210,240,0.13)', 1.5);

      // Crosshair axes
      ctx.save();
      ctx.strokeStyle = 'rgba(148,210,240,0.15)';
      ctx.lineWidth = 1.4;
      ctx.setLineDash([4, 12]);
      ctx.beginPath();
      ctx.moveTo(c - R * 0.9, c);
      ctx.lineTo(c + R * 0.9, c);
      ctx.moveTo(c, c - R * 0.9);
      ctx.lineTo(c, c + R * 0.9);
      ctx.stroke();
      ctx.restore();

      // Rim ticks
      for (let i = 0; i < 72; i++) {
        const a = (i / 72) * Math.PI * 2;
        const major = i % 3 === 0;
        const cardinal = i % 18 === 0;
        const r0 = cardinal ? R * 0.9 : major ? R * 0.915 : R * 0.945;
        const r1 = R * 0.982;
        ctx.strokeStyle = cardinal
          ? 'rgba(255,132,78,0.95)'
          : major
            ? 'rgba(170,222,246,0.55)'
            : 'rgba(148,205,232,0.28)';
        ctx.lineWidth = cardinal ? 4.5 : major ? 2.6 : 1.5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(c + Math.cos(a) * r0, c + Math.sin(a) * r0);
        ctx.lineTo(c + Math.cos(a) * r1, c + Math.sin(a) * r1);
        ctx.stroke();
      }

      // Signature arcs: signal orange and teal
      ctx.lineCap = 'round';
      ctx.strokeStyle = 'rgba(238,91,43,0.82)';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(c, c, R * 0.868, -1.12, -0.58);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(45,205,192,0.72)';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(c, c, R * 0.868, 0.42, 0.86);
      ctx.stroke();

      // Small diamond markers on the orange arc ends
      const diamond = (r: number, a: number, color: string, s: number) => {
        const x = c + Math.cos(a) * r;
        const y = c + Math.sin(a) * r;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(a + Math.PI / 4);
        ctx.fillStyle = color;
        ctx.fillRect(-s, -s, s * 2, s * 2);
        ctx.restore();
      };
      diamond(R * 0.868, -1.12, 'rgba(238,91,43,0.95)', 6);
      diamond(R * 0.868, -0.58, 'rgba(238,91,43,0.95)', 6);
      diamond(R * 0.868, 0.42, 'rgba(45,205,192,0.9)', 5);
      diamond(R * 0.868, 0.86, 'rgba(45,205,192,0.9)', 5);

      // Cardinal labels
      ctx.font = `700 17px ${FONT_MONO}`;
      ctx.fillStyle = 'rgba(160,215,240,0.5)';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const labelR = R * 0.82;
      const labels: [string, number][] = [
        ['0', -Math.PI / 2],
        ['90', 0],
        ['180', Math.PI / 2],
        ['270', Math.PI],
      ];
      for (const [txt, a] of labels) {
        ctx.fillText(txt, c + Math.cos(a) * labelR, c + Math.sin(a) * labelR);
      }
      ctx.restore();
    },
    opts,
  );
}

/**
 * Linear grey brushed-metal roughness map (NoColorSpace). Materials using it
 * should set roughness ≈ 0.5–0.65 so the streaks land in a satin range.
 */
export function makeBrushedTexture(anisotropy = 4): THREE.CanvasTexture {
  const S = 512;
  const canvas = document.createElement('canvas');
  canvas.width = S;
  canvas.height = S;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, S, S);
    let seed = 20260;
    const rnd = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };
    for (let i = 0; i < 2600; i++) {
      const y = rnd() * S;
      const x = rnd() * S;
      const w = 20 + rnd() * 200;
      const light = rnd() > 0.5;
      const a = 0.03 + rnd() * 0.08;
      ctx.strokeStyle = light ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a})`;
      ctx.lineWidth = 0.5 + rnd() * 1.4;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + w, y);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.NoColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = anisotropy;
  tex.needsUpdate = true;
  return tex;
}

/* ------------------------------------------------------------------ */
/* Soft additive glow                                                  */
/* ------------------------------------------------------------------ */

export function makeGlowTexture(): THREE.CanvasTexture {
  const S = 256;
  const tex = makeTexture(S, S, (ctx) => {
    const g = ctx.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.18, 'rgba(255,255,255,0.82)');
    g.addColorStop(0.42, 'rgba(255,255,255,0.34)');
    g.addColorStop(0.72, 'rgba(255,255,255,0.09)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, S, S);
  });
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* ------------------------------------------------------------------ */
/* Generic laser / silkscreen text decal                               */
/* ------------------------------------------------------------------ */

export interface TextDecalOptions extends TexOptions {
  /** Output canvas size. */
  width?: number;
  height?: number;
  color?: string;
  family?: string;
  weight?: number;
  sub?: string;
  subColor?: string;
  subFamily?: string;
  /** Short accent bar above the main text. */
  bar?: string | false;
  /** Rounded outline frame. */
  border?: string | false;
  maxLines?: number;
  /** Main font size as a fraction of canvas height. */
  sizeRatio?: number;
}

/**
 * Transparent decal with fitted main text, optional accent bar and sub-line.
 * Works for flat panels, film capacitors and laser markings (even curved ones
 * when mapped onto a partial cylinder).
 */
export function makeTextDecalTexture(text: string, o: TextDecalOptions = {}): THREE.CanvasTexture {
  const W = o.width ?? 768;
  const H = o.height ?? 256;
  return makeTexture(
    W,
    H,
    (ctx, w, h) => {
      const color = o.color ?? 'rgba(240,238,230,0.92)';
      const family = o.family ?? FONT_SANS;
      const weight = o.weight ?? 700;
      const padX = w * 0.08;
      const maxW = w - padX * 2;

      if (o.border) {
        ctx.strokeStyle = o.border;
        ctx.lineWidth = Math.max(2, h * 0.014);
        roundRectPath(ctx, padX * 0.55, padX * 0.55, w - padX * 1.1, h - padX * 1.1, h * 0.09);
        ctx.stroke();
      }

      const clean = (text || '').trim();
      // Choose a single-line size if possible, otherwise wrap up to maxLines.
      const startSize = h * (o.sizeRatio ?? 0.38);
      setFont(ctx, weight, startSize, family);
      let lines: string[];
      let fontSize: number;
      if (ctx.measureText(clean).width <= maxW) {
        lines = [clean];
        fontSize = fitFontSize(ctx, clean, { weight, family, maxWidth: maxW, size: startSize, minSize: h * 0.12 });
      } else {
        fontSize = h * (o.sizeRatio ?? 0.38) * 0.58;
        setFont(ctx, weight, fontSize, family);
        lines = wrapLines(ctx, clean, maxW, o.maxLines ?? 2).slice(0, o.maxLines ?? 2);
        let widest = 0;
        for (const l of lines) widest = Math.max(widest, ctx.measureText(l).width);
        if (widest > maxW) fontSize *= maxW / widest;
      }

      const barH = o.bar ? h * 0.028 : 0;
      const barGap = o.bar ? h * 0.075 : 0;
      const lineH = fontSize * 1.12;
      const subSize = o.sub ? Math.max(12, h * 0.1) : 0;
      const subGap = o.sub ? h * 0.085 : 0;
      const blockH = barH + barGap + lines.length * lineH + subGap + subSize;
      let y = (h - blockH) / 2;

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      if (o.bar) {
        const bw = Math.min(w * 0.2, Math.max(w * 0.1, fontSize * 0.7));
        ctx.fillStyle = o.bar;
        roundRectPath(ctx, w / 2 - bw / 2, y, bw, barH, barH / 2);
        ctx.fill();
        y += barH + barGap;
      }

      ctx.fillStyle = color;
      setFont(ctx, weight, fontSize, family);
      for (const l of lines) {
        ctx.fillText(l, w / 2, y + lineH / 2);
        y += lineH;
      }

      if (o.sub) {
        y += subGap;
        const sub = o.sub;
        const fam = o.subFamily ?? FONT_MONO;
        const size = fitFontSize(ctx, sub, { weight: 700, family: fam, maxWidth: maxW, size: subSize, minSize: 9 });
        ctx.fillStyle = o.subColor ?? color;
        setFont(ctx, 700, size, fam);
        ctx.fillText(sub, w / 2, y + subSize / 2 + (subSize - size) * 0.3);
      }
    },
    o,
  );
}

/* ------------------------------------------------------------------ */
/* PCB module silkscreen + copper art                                  */
/* ------------------------------------------------------------------ */

export interface ModuleTextureOptions extends TexOptions {
  length: number;
  depth: number;
  pcb: string;
  accent: string;
  label: string;
  sub: string;
  labelCX: number;
  labelMaxW: number;
  ic: { x: number; z: number; w: number; d: number };
  pads: { x: number; z: number; square?: boolean }[];
  rowOffset: number;
}

export function makeModuleTexture(o: ModuleTextureOptions): THREE.CanvasTexture {
  const W = 1600;
  const H = Math.round(Math.max(560, Math.min(1100, (W * o.depth) / o.length)));
  const sx = W / o.length;
  const sy = H / o.depth;
  const wx = (x: number) => (x / o.length + 0.5) * W;
  const wz = (z: number) => (z / o.depth + 0.5) * H;

  return makeTexture(
    W,
    H,
    (ctx) => {
      // Solder mask base
      ctx.fillStyle = o.pcb;
      ctx.fillRect(0, 0, W, H);
      const sheen = ctx.createLinearGradient(0, 0, W, H);
      sheen.addColorStop(0, 'rgba(255,255,255,0.09)');
      sheen.addColorStop(0.45, 'rgba(255,255,255,0.015)');
      sheen.addColorStop(1, 'rgba(0,0,0,0.2)');
      ctx.fillStyle = sheen;
      ctx.fillRect(0, 0, W, H);

      // Subtle fibre-glass speckle
      let seed = 1337;
      const rnd = () => {
        seed = (seed * 1664525 + 1013904223) % 4294967296;
        return seed / 4294967296;
      };
      ctx.fillStyle = 'rgba(255,255,255,0.035)';
      for (let i = 0; i < 220; i++) {
        ctx.fillRect(rnd() * W, rnd() * H, 2 + rnd() * 3, 2 + rnd() * 3);
      }

      const trace = withAlpha(mixHex(o.pcb, '#d8f0ff', 0.34), 0.56);
      const traceHi = withAlpha(mixHex(o.pcb, '#d8f0ff', 0.55), 0.5);
      const lw = Math.max(3, 0.055 * sx);
      const viaAt = (x: number, z: number, r = 0.05) => {
        const px = wx(x);
        const pz = wz(z);
        ctx.fillStyle = '#e7b95c';
        ctx.beginPath();
        ctx.arc(px, pz, r * sx, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#07111a';
        ctx.beginPath();
        ctx.arc(px, pz, r * 0.42 * sx, 0, Math.PI * 2);
        ctx.fill();
      };
      const polyline = (pts: [number, number][], color = trace, width = lw) => {
        ctx.save();
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        pts.forEach(([x, z], i) => {
          const px = wx(x);
          const pz = wz(z);
          if (i === 0) ctx.moveTo(px, pz);
          else ctx.lineTo(px, pz);
        });
        ctx.stroke();
        ctx.restore();
      };

      // Traces from each header pad toward the central IC footprint.
      const ic = o.ic;
      o.pads.forEach((pad, i) => {
        const dirZ = pad.z > 0 ? -1 : 1;
        const side = pad.x >= ic.x ? 1 : -1;
        const startX = pad.x;
        const startZ = pad.z + dirZ * 0.16;
        const diagX = startX + side * 0.12;
        const diagZ = startZ + dirZ * 0.12;
        const lane = ic.z + dirZ * (ic.d / 2 + 0.2 + ((i * 7) % 5) * 0.075);
        const targetX = ic.x + (i - (o.pads.length - 1) / 2) * 0.045;
        const innerX = targetX + side * 0.1;
        const pts: [number, number][] = [
          [startX, pad.z],
          [startX, startZ],
          [diagX, diagZ],
          [diagX, lane],
          [targetX, lane],
          [targetX, ic.z + dirZ * (ic.d / 2 + 0.1)],
        ];
        polyline(pts, i % 4 === 0 ? traceHi : trace, lw);
        // Staggered vias in the channel around the IC
        if (i % 2 === 0) viaAt(innerX, lane, 0.042);
      });

      // Decorative border bus traces with vias at the corners
      const inset = 0.2;
      polyline(
        [
          [-o.length / 2 + inset, -o.depth / 2 + inset],
          [-o.length / 2 + inset + 0.3, -o.depth / 2 + inset],
        ],
        trace,
        lw,
      );
      viaAt(-o.length / 2 + inset, -o.depth / 2 + inset, 0.045);
      viaAt(o.length / 2 - inset, -o.depth / 2 + inset, 0.045);
      viaAt(o.length / 2 - inset, o.depth / 2 - inset, 0.045);
      viaAt(-o.length / 2 + inset, o.depth / 2 - inset, 0.045);

      // Mounting holes at the corners
      for (const hx of [-o.length / 2 + 0.22, o.length / 2 - 0.22]) {
        for (const hz of [-o.depth / 2 + 0.22, o.depth / 2 - 0.22]) {
          const px = wx(hx);
          const pz = wz(hz);
          ctx.fillStyle = 'rgba(231,185,92,0.95)';
          ctx.beginPath();
          ctx.arc(px, pz, 0.115 * sx, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#07111a';
          ctx.beginPath();
          ctx.arc(px, pz, 0.065 * sx, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // IC footprint (silkscreen outline, pin ticks, pin-1 notch)
      const icX0 = wx(ic.x - ic.w / 2 - 0.05);
      const icX1 = wx(ic.x + ic.w / 2 + 0.05);
      const icZ0 = wz(ic.z - ic.d / 2 - 0.05);
      const icZ1 = wz(ic.z + ic.d / 2 + 0.05);
      ctx.strokeStyle = 'rgba(244,247,250,0.88)';
      ctx.lineWidth = Math.max(2.5, 0.014 * sx);
      ctx.lineJoin = 'round';
      ctx.strokeRect(icX0, icZ0, icX1 - icX0, icZ1 - icZ0);
      const pinsPerSide = 8;
      ctx.lineWidth = Math.max(2, 0.011 * sx);
      for (let i = 0; i < pinsPerSide; i++) {
        const t = (i + 0.5) / pinsPerSide;
        const px = icX0 + (icX1 - icX0) * t;
        ctx.beginPath();
        ctx.moveTo(px, icZ0 - 0.06 * sy);
        ctx.lineTo(px, icZ0);
        ctx.moveTo(px, icZ1);
        ctx.lineTo(px, icZ1 + 0.06 * sy);
        ctx.stroke();
      }
      // Pin-1 dimple
      ctx.fillStyle = 'rgba(244,247,250,0.9)';
      ctx.beginPath();
      ctx.arc(icX0 + 0.1 * sx, icZ1 - 0.1 * sy, 0.03 * sx, 0, Math.PI * 2);
      ctx.fill();

      // Header courtyard outlines
      ctx.strokeStyle = 'rgba(244,247,250,0.32)';
      ctx.lineWidth = Math.max(2, 0.01 * sx);
      ctx.setLineDash([0.08 * sx, 0.06 * sx]);
      for (const s of [-1, 1]) {
        const z0 = wz(s * o.rowOffset - 0.14);
        const z1 = wz(s * o.rowOffset + 0.14);
        ctx.strokeRect(wx(-o.length / 2 + 0.28), Math.min(z0, z1), wx(o.length / 2 - 0.28) - wx(-o.length / 2 + 0.28), Math.abs(z1 - z0));
      }
      ctx.setLineDash([]);

      // Pin pads
      o.pads.forEach((pad, i) => {
        const px = wx(pad.x);
        const pz = wz(pad.z);
        const outer = 0.095 * sx;
        const hole = 0.045 * sx;
        ctx.fillStyle = '#edc165';
        if (pad.square) {
          roundRectPath(ctx, px - outer, pz - outer, outer * 2, outer * 2, outer * 0.18);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(px, pz, outer, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = '#07111a';
        ctx.beginPath();
        ctx.arc(px, pz, hole, 0, Math.PI * 2);
        ctx.fill();
        // Highlight arc on the copper ring
        ctx.strokeStyle = 'rgba(255,240,204,0.65)';
        ctx.lineWidth = Math.max(1.5, outer * 0.14);
        ctx.beginPath();
        ctx.arc(px, pz, outer * 0.74, Math.PI * 1.05, Math.PI * 1.55);
        ctx.stroke();

        // Pin number on the board, nudged toward the centre
        const dir = pad.z > 0 ? -1 : 1;
        const numY = wz(pad.z + dir * 0.24);
        ctx.fillStyle = 'rgba(244,247,250,0.92)';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        setFont(ctx, 700, Math.max(13, 0.085 * sx), FONT_MONO);
        ctx.fillText(String(i + 1), px, numY);
        void pz;
      });

      // Pin-1 marker triangle beside pad 1
      const p0 = o.pads[0];
      if (p0) {
        const px = wx(p0.x);
        const pz = wz(p0.z);
        const dir = p0.z > 0 ? 1 : -1;
        const ty = pz + dir * 0.27 * sy;
        const ts = 0.07 * sx;
        ctx.fillStyle = o.accent;
        ctx.beginPath();
        ctx.moveTo(px, ty);
        ctx.lineTo(px - ts, ty + dir * ts * 1.25);
        ctx.lineTo(px + ts, ty + dir * ts * 1.25);
        ctx.closePath();
        ctx.fill();
      }

      // Silkscreen label block
      const cx = wx(o.labelCX);
      const maxW = o.labelMaxW * sx;
      const mainSize = 0.34 * sx;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const main = (o.label || 'MODULE').trim();
      setFont(ctx, 700, mainSize, FONT_SANS);
      let lines: string[];
      let fs: number;
      if (ctx.measureText(main).width <= maxW) {
        lines = [main];
        fs = fitFontSize(ctx, main, { weight: 700, family: FONT_SANS, maxWidth: maxW, size: mainSize, minSize: 0.16 * sx });
      } else {
        fs = mainSize * 0.62;
        setFont(ctx, 700, fs, FONT_SANS);
        lines = wrapLines(ctx, main, maxW, 2).slice(0, 2);
        let widest = 0;
        for (const l of lines) widest = Math.max(widest, ctx.measureText(l).width);
        if (widest > maxW) fs *= maxW / widest;
      }
      const lineH = fs * 1.12;
      const cy = H * 0.43;
      ctx.fillStyle = 'rgba(246,249,251,0.95)';
      setFont(ctx, 700, fs, FONT_SANS);
      const blockTop = cy - (lines.length * lineH) / 2;
      lines.forEach((l, i) => ctx.fillText(l, cx, blockTop + lineH * (i + 0.5)));

      let below = blockTop + lines.length * lineH + 0.075 * sy;
      // Accent bar
      const barW = Math.min(maxW * 0.42, 0.72 * sx);
      ctx.fillStyle = o.accent;
      roundRectPath(ctx, cx - barW / 2, below, barW, Math.max(4, 0.036 * sy), 3);
      ctx.fill();
      below += 0.045 * sy + 0.075 * sy;
      // Sub line
      const sub = o.sub;
      const subSize = fitFontSize(ctx, sub, { weight: 700, family: FONT_MONO, maxWidth: maxW, size: 0.1 * sx, minSize: 9 });
      ctx.fillStyle = 'rgba(244,247,250,0.8)';
      setFont(ctx, 700, subSize, FONT_MONO);
      ctx.fillText(sub, cx, below + subSize * 0.45);
    },
    o,
  );
}

/* ------------------------------------------------------------------ */
/* Circular can-top marking                                            */
/* ------------------------------------------------------------------ */

export function makeCanTopTexture(text: string, sub: string, ink: string, opts: TexOptions = {}): THREE.CanvasTexture {
  const S = 512;
  return makeTexture(
    S,
    S,
    (ctx) => {
      const c = S / 2;
      // Faint engraved ring
      ctx.strokeStyle = withAlpha(ink, 0.35);
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(c, c, S * 0.43, 0, Math.PI * 2);
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const main = (text || 'TO-18').trim();
      const size = fitFontSize(ctx, main, { weight: 700, family: FONT_SANS, maxWidth: S * 0.68, size: S * 0.2, minSize: 30 });
      ctx.fillStyle = withAlpha(ink, 0.82);
      setFont(ctx, 700, size, FONT_SANS);
      ctx.fillText(main, c, c - S * 0.045);

      setFont(ctx, 700, S * 0.075, FONT_MONO);
      ctx.fillStyle = withAlpha(ink, 0.62);
      ctx.fillText(sub, c, c + S * 0.135);

      // Two tiny tick marks
      ctx.strokeStyle = withAlpha(ink, 0.5);
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(c - S * 0.09, c + S * 0.25);
      ctx.lineTo(c + S * 0.09, c + S * 0.25);
      ctx.stroke();
    },
    opts,
  );
}
