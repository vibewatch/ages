import * as THREE from 'three';
import type { Geo } from '../geo.ts';
import { INK, ink } from '../ink.ts';
import { pathAt, revealer, stripIndex, type Path } from './path.ts';

/** Variants of the one route stroke: weight (1 = journey), dashes for planned/uncertain routes, dimmed for a retreat. */
export interface StrokeOpts { weight?: number; dashed?: boolean; dim?: boolean }

/** A path arrow: `reveal` grows it, `frame` places the head each frame (sc: current model scale), `fade` 0..1 hides it. */
export interface Arrow {
  obj: THREE.Object3D;
  own: { dispose(): void }[];
  reveal(k: number): void;
  frame(k: number, sc: number, carried: boolean): void;
  fade(x: number): void;
}

/** Journey-trail colour: the journey's own hue, enriched just enough to read on the terrain (neutral inks stay ink). */
export function trailColors(color: string): { body: THREE.Color; rim: THREE.Color; light: THREE.Color; dark: THREE.Color } {
  const hsl = { h: 0, s: 0, l: 0 };
  new THREE.Color(color).getHSL(hsl, THREE.SRGBColorSpace);
  const ink = hsl.s < 0.12;
  const s = ink ? hsl.s : THREE.MathUtils.clamp(hsl.s * 1.1, 0.45, 0.8), l = THREE.MathUtils.clamp(hsl.l, ink ? 0.22 : 0.38, ink ? 0.3 : 0.5);
  const mk = (dl: number, ds = 0) => new THREE.Color().setHSL(hsl.h, THREE.MathUtils.clamp(s + ds, 0, 1), THREE.MathUtils.clamp(l + dl, 0, 1), THREE.SRGBColorSpace);
  return { body: mk(0), rim: mk(-l * 0.6, 0.05), light: mk(ink ? 0.12 : 0.1, -0.05), dark: mk(-l * 0.25) };
}

/**
 * A journey leg drawn like a brush stroke on the sand table: a rich body with a fine dark rim and a soft shadow, paper
 * dashes flowing along its spine in the direction of travel, and a barbed two-tone arrowhead whose tip lands on the
 * stop. Its on-screen width is kept at every zoom so earlier legs still read in the closing overview. This is the one
 * line design of every moving thing (journeys, routes, armies, fleets); variants only change its weight, break the
 * body into dashes (a planned or uncertain route) or dim it (a retreat). See docs/design/map-design.md.
 *
 * `s0` is the model scale it is first laid at; `clock` reads the story clock (the paper dashes flow on it).
 */
export function trailArrow(geo: Geo, path: Path, color: string, v: StrokeOpts, s0: number, clock: () => number): Arrow {
  // half-widths in model-scale units: body, rim and shadow (the ribbon spans all three)
  const wk = v.weight ?? 1, BODY = 0.2, RIM = 0.25, SHADOW = 0.34 * wk, H = 0.95 * wk, OPACITY = v.dim ? 0.55 : 1;
  const C = trailColors(color);
  const n = path.p.length;
  const pos = new Float32Array(n * 2 * 3), side = new Float32Array(n * 2), dist = new Float32Array(n * 2), lift = new Float32Array(n);
  const attr = new THREE.BufferAttribute(pos, 3);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', attr);
  g.setAttribute('aSide', new THREE.BufferAttribute(side, 1));
  g.setAttribute('aDist', new THREE.BufferAttribute(dist, 1));
  g.setIndex(stripIndex(n));
  const sv = new THREE.Vector3(), dv = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  const lay = (sc: number) => {
    const brush = Math.min(path.total * 0.2, 1.6 * sc);
    for (let i = 0; i < n; i++) {
      const a = path.p[Math.max(0, i - 1)], b = path.p[Math.min(n - 1, i + 1)];
      dv.copy(b).sub(a).setY(0).normalize();
      sv.crossVectors(up, dv).normalize();
      // the stroke starts slim like a brush touching paper, then swells to full width
      const t = THREE.MathUtils.smoothstep(path.len[i], 0, brush);
      const w = SHADOW * sc * (0.45 + 0.55 * t);
      // level cross-sections over the higher bank, so the stroke lies flat instead of folding on slopes
      let y = path.p[i].y;
      for (let s = 0; s < 2; s++) {
        const sx = path.p[i].x + sv.x * w * (s ? -1 : 1), sz = path.p[i].z + sv.z * w * (s ? -1 : 1);
        y = Math.max(y, Math.max(0, geo.height(geo.lon(sx), geo.lat(sz))) + 0.02);
        pos.set([sx, 0, sz], (i * 2 + s) * 3);
        side[i * 2 + s] = s ? -1 : 1;
        dist[i * 2 + s] = path.len[i];
      }
      lift[i] = y;
    }
    // a short running max smooths ridges into gentle humps
    for (let i = 0; i < n; i++) {
      let y = lift[i];
      for (let d = -2; d <= 2; d++) y = Math.max(y, lift[Math.min(n - 1, Math.max(0, i + d))] - Math.abs(d) * 0.01);
      pos[i * 6 + 1] = pos[i * 6 + 4] = y;
    }
    attr.needsUpdate = true;
    g.boundingSphere = null;
  };
  let built = s0;
  lay(built);
  // the shader writes sRGB directly (like the terrain), while THREE.Color holds linear values
  const v3 = (c: THREE.Color) => { const k = c.clone().convertLinearToSRGB(); return new THREE.Vector3(k.r, k.g, k.b); };
  const mat = ink(new THREE.ShaderMaterial({
    vertexShader: TRAIL_VERT, fragmentShader: TRAIL_FRAG, side: THREE.DoubleSide,
    uniforms: {
      uBody: { value: v3(C.body) }, uRim: { value: v3(C.rim) }, uLight: { value: v3(C.light) }, uPaper: { value: new THREE.Vector3(0.984, 0.953, 0.875) },
      uB: { value: (BODY * wk) / SHADOW }, uR: { value: (RIM * wk) / SHADOW }, uFlow: { value: 0 }, uPeriod: { value: 0.8 * built }, uOpacity: { value: OPACITY },
      uGap: { value: v.dashed ? 1.1 * built : 0 },
    },
  }));
  const mesh = new THREE.Mesh(g, mat);
  mesh.renderOrder = INK.trail;
  const reveal = revealer(path, g);
  reveal(0);

  // the arrowhead: a barbed dart (tip, wings and a notch) with a lit and a shaded half, a dark rim and a soft shadow
  const dart = (pts: number[][], cols: THREE.Color[] | null, c: string | THREE.Color, opacity: number, order: number) => {
    const hg = new THREE.BufferGeometry();
    hg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pts.flatMap(([x, z]) => [x, 0, z])), 3));
    if (cols) hg.setAttribute('color', new THREE.BufferAttribute(new Float32Array(cols.flatMap(k => [k.r, k.g, k.b])), 3));
    const m = new THREE.Mesh(hg, ink(new THREE.MeshBasicMaterial({
      color: cols ? '#ffffff' : c, vertexColors: !!cols, opacity, side: THREE.DoubleSide, toneMapped: false,
    })));
    m.renderOrder = order;
    return m;
  };
  const T = [0, 1], R = [0.55, -0.2], N = [0, 0.14], L = [-0.55, -0.2];
  const grow = (k: number, [x, z]: number[]) => [x * k, 0.2 + (z - 0.2) * k];
  const tri = (k: number) => [T, L, N, T, N, R].map(p => grow(k, p));
  const face = dart(tri(1), [C.light, C.light, C.light, C.dark, C.dark, C.dark], '#fff', 1, INK.dart);
  const rim = dart(tri(1.16), null, '#' + C.rim.getHexString(THREE.SRGBColorSpace), 1, INK.dartRim);
  const shadow = dart(tri(1.3), null, '#1c140c', 0.22, INK.dartShadow);
  const head = new THREE.Group().add(shadow, rim, face);
  if (v.dim) for (const m of [face, rim, shadow]) (m.material as THREE.MeshBasicMaterial).opacity *= OPACITY;
  shadow.position.set(0.05, -0.002, -0.06);
  const obj = new THREE.Group().add(mesh, head);
  const tmp = new THREE.Vector3();
  let flow = 0, last = clock();
  return {
    obj, own: [g, mat, ...[face, rim, shadow].flatMap(m => [m.geometry, m.material as THREE.Material])],
    reveal,
    frame: (x, sc) => {
      if (Math.abs(sc / built - 1) > 0.06) {
        built = sc; lay(sc);
        mat.uniforms.uPeriod.value = 0.8 * sc;
        if (v.dashed) mat.uniforms.uGap.value = 1.1 * sc;
      }
      const now = clock();
      flow += Math.max(0, now - last) * 0.55 * sc;
      last = now;
      mat.uniforms.uFlow.value = flow;
      const size = H * sc;
      // the stroke ends beneath the head, whose tip lands exactly on the revealed end
      reveal(Math.max(0, x - (size * 0.75) / path.total));
      const a = pathAt(path, x, tmp);
      head.visible = x * path.total > size * 0.6;
      head.position.copy(a.pos).addScaledVector(a.dir, -size);
      // a flat head floats over the highest ground beneath it so slopes don't swallow its wings
      let y = a.pos.y;
      for (const [f, sd] of [[1, 0], [0.2, 0], [-0.2, 0.64], [-0.2, -0.64], [0.5, 0.35], [0.5, -0.35]]) {
        const px = head.position.x + (a.dir.x * f + a.dir.z * sd) * size, pz = head.position.z + (a.dir.z * f - a.dir.x * sd) * size;
        y = Math.max(y, geo.height(geo.lon(px), geo.lat(pz)));
      }
      head.position.y = y + 0.04;
      head.rotation.y = Math.atan2(a.dir.x, a.dir.z);
      head.scale.setScalar(size);
    },
    fade: x => { mat.uniforms.uOpacity.value = OPACITY * (1 - x); head.visible = false; },
  };
}

/** Journey trail: rich body, fine dark rim, soft shadow and paper dashes flowing along the spine (colours are sRGB). */
const TRAIL_VERT = /* glsl */ `
attribute float aSide;
attribute float aDist;
varying float vSide;
varying float vDist;
void main() {
  vSide = aSide;
  vDist = aDist;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const TRAIL_FRAG = /* glsl */ `
uniform vec3 uBody;
uniform vec3 uRim;
uniform vec3 uLight;
uniform vec3 uPaper;
uniform float uB;
uniform float uR;
uniform float uFlow;
uniform float uPeriod;
uniform float uOpacity;
uniform float uGap;
varying float vSide;
varying float vDist;
void main() {
  // a dashed variant breaks the whole stroke into even dashes (planned or uncertain routes)
  float on = 1.0;
  if (uGap > 0.0) {
    float g = fract(vDist / uGap), w = max(fwidth(vDist / uGap), 1e-4);
    on = smoothstep(0.0, w, g) * (1.0 - smoothstep(0.62 - w, 0.62 + w, g));
  }
  float a = abs(vSide);
  float aa = max(fwidth(a), 1e-4);
  float body = 1.0 - smoothstep(uB - aa, uB + aa, a);
  float stroke = 1.0 - smoothstep(uR - aa, uR + aa, a);
  // lit from the upper left like the terrain: a soft sheen on one flank of the stroke
  float lit = smoothstep(-uB, uB, vSide) * (1.0 - smoothstep(uB * 0.55, uB, a));
  vec3 c = mix(uBody, uLight, lit * 0.55);
  c = mix(uRim, c, body);
  // flowing paper dashes on the spine show the direction of travel
  float ph = fract((vDist - uFlow) / uPeriod);
  float dash = smoothstep(0.0, 0.06, ph) * (1.0 - smoothstep(0.42, 0.48, ph));
  float spine = 1.0 - smoothstep(0.17 * uB - aa, 0.17 * uB + aa, a);
  c = mix(c, uPaper, dash * spine * 0.92);
  float shadow = (1.0 - smoothstep(uR, 1.0, a)) * 0.38;
  float alpha = stroke + (1.0 - stroke) * shadow;
  vec3 col = mix(vec3(0.11, 0.08, 0.05), c, stroke / max(alpha, 1e-4));
  gl_FragColor = vec4(col, alpha * on * uOpacity);
}`;
