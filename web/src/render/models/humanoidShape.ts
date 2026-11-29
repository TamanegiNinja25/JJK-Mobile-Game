// Body measurements and the geometry the humanoid builder shapes them with (see humanoid.ts).
import type { HumanoidSpec, Outfit } from './humanoid';
import * as THREE from 'three';
import { V3, concat, LOW_POLY } from '../geo';
import { RigBuilder } from '../rig';
import { clamp, lerp } from '../../core/util';

/** overall scale: keeps every character about the height it was before 2.7.9 */
export const S0 = 1.03;
/** how far each outfit's coat reaches by default (see HumanoidSpec.coat) */
export const COAT: Record<Outfit, number> = {
  uniform: 1.0, uniformHood: 1.0, uniformHigh: 1.08, uniformSkirt: 0, suit: 0.14, labcoat: 1.12,
  casual: 0, robe: 1.92, tank: 0, patchwork: 0, kimono: 1.95,
};

/** Every measurement of one body, worked out once from its spec. */
export interface Body {
  r: RigBuilder;
  spec: HumanoidSpec;
  fem: boolean;
  /** length scale (height) and width scale (build) */
  S: number; W: number;
  LU: number; LL: number; AH: number; hipY: number; SC: number; CS: number; CN: number; NH: number;
  SW: number; AU: number; AL: number; hipW: number;
  /** head: radius, centre (in the head bone's space), eye placement, and the face's scale against the old head */
  hr: number; hc: V3; eyeX: number; eyeY: number; eyeZ: number; fk: number;
  chest: { rx: number; ry: number; rz: number; y: number };
  waist: [number, number, number];
  waistZ: number;
  pelvis: { rx: number; ry: number; rz: number };
  arm: [number, number, number, number];
  leg: [number, number, number, number];
  /** how far the coat reaches below the hip joints (0: no coat skirt) */
  coatLen: number;
}

export function measure(r: RigBuilder, spec: HumanoidSpec): Body {
  const H = spec.height ?? 1, B = spec.bulk ?? 1, fem = !!spec.fem;
  const S = S0 * H;
  const W = S0 * B * (0.7 + 0.3 * H);
  const legs = spec.legs ?? 1, sh = spec.shoulders ?? 1;
  const LU = 0.455 * S * legs, LL = 0.43 * S * legs, AH = 0.072 * S;
  const hipY = LU + LL + AH + 0.035 * S + 0.013 * S;
  const hr = 0.106 * S0 * (spec.head ?? 1) * (0.68 + 0.32 * H);
  const hc: V3 = [0, hr * 0.98, hr * 0.04];
  const f = spec.coat ?? COAT[spec.outfit];
  const coatLen = f <= 0 ? 0 : f <= 1 ? f * LU : LU + (f - 1) * LL * 0.92;
  return {
    r, spec, fem, S, W, LU, LL, AH, hipY,
    SC: 0.21 * S, CS: 0.25 * S, CN: 0.285 * S, NH: 0.072 * S,
    SW: (fem ? 0.148 : 0.17) * W * sh,
    AU: 0.29 * S, AL: 0.255 * S,
    hipW: (fem ? 0.09 : 0.086) * W,
    hr, hc, eyeX: hr * 0.36, eyeY: hc[1] - hr * 0.08, eyeZ: hc[2] + hr * 0.835, fk: hr / 0.215,
    chest: { rx: (fem ? 0.135 : 0.158) * W * Math.sqrt(sh), ry: 0.155 * S, rz: (fem ? 0.104 : 0.112) * W, y: 0.115 * S },
    waist: fem ? [0.142 * W, 0.118 * W, 0.13 * W] : [0.138 * W, 0.13 * W, 0.152 * W],
    waistZ: fem ? 0.8 : 0.74,
    pelvis: { rx: (fem ? 0.158 : 0.145) * W, ry: 0.1 * S, rz: (fem ? 0.112 : 0.104) * W },
    arm: fem ? [0.041 * W, 0.034 * W, 0.034 * W, 0.027 * W] : [0.048 * W, 0.04 * W, 0.04 * W, 0.031 * W],
    leg: fem ? [0.074 * W, 0.05 * W, 0.05 * W, 0.034 * W] : [0.076 * W, 0.054 * W, 0.054 * W, 0.038 * W],
    coatLen,
  };
}

// ------------------------------------------------------------------ geometry helpers

export const lp = (n: number, min: number) => Math.max(min, Math.round(n * LOW_POLY.factor));

/** An open shell seen from both sides: the outer surface, and an inner copy pushed in by `th` and turned to face inward. */
export function shell2(g: THREE.BufferGeometry, th: number): [THREE.BufferGeometry, THREE.BufferGeometry] {
  const a = g.index ? g.toNonIndexed() : g;
  a.computeVertexNormals();
  const b = a.clone();
  const P = b.getAttribute('position') as THREE.BufferAttribute, N = b.getAttribute('normal') as THREE.BufferAttribute;
  for (let i = 0; i < P.count; i++) {
    P.setXYZ(i, P.getX(i) - N.getX(i) * th, P.getY(i) - N.getY(i) * th, P.getZ(i) - N.getZ(i) * th);
    N.setXYZ(i, -N.getX(i), -N.getY(i), -N.getZ(i));
  }
  // reverse the winding so the inner copy faces the other way
  for (let i = 0; i + 2 < P.count; i += 3) {
    for (const A of [P, N]) {
      const x = A.getX(i + 1), y = A.getY(i + 1), z = A.getZ(i + 1);
      A.setXYZ(i + 1, A.getX(i + 2), A.getY(i + 2), A.getZ(i + 2));
      A.setXYZ(i + 2, x, y, z);
    }
  }
  return [concat([a]), b];
}

/** Part of a cone frustum around Y, hanging down from y = 0: radius `rt` at the top, `rb` at the bottom. theta 0 = front (+z), PI/2 = +x. */
export function panel(rt: number, rb: number, h: number, t0: number, tl: number, seg = 10, hseg = 2) {
  const g = new THREE.CylinderGeometry(rt, rb, h, lp(seg, 5), hseg, true, t0, tl);
  g.translate(0, -h / 2, 0);
  return g;
}

/** The anime head: an egg-shaped skull narrowing into the jaw and a pointed chin, `hr` in radius. */
export function headGeo(hr: number) {
  const g = new THREE.SphereGeometry(1, lp(26, 14), lp(20, 11));
  const P = g.getAttribute('position') as THREE.BufferAttribute;
  for (let i = 0; i < P.count; i++) {
    let x = P.getX(i) * 0.92, y = P.getY(i) * 1.04, z = P.getZ(i);
    if (y < 0.15) {
      const t = Math.min(1, (0.15 - y) / 1.19);
      const front = Math.max(0, z);
      x *= 1 - 0.42 * Math.pow(t, 1.25);
      z *= z < 0 ? 1 - 0.35 * t : 1 - 0.06 * t;
      y -= 0.16 * t * t * (0.4 + 0.6 * front);
    }
    if (z > 0.55) z = 0.55 + (z - 0.55) * 0.8;
    P.setXYZ(i, x * hr, y * hr, z * hr);
  }
  g.computeVertexNormals();
  return g;
}

/** A surface of revolution around Y from [radius, height] points, `zs` deep for every unit wide. */
export function lathe(pts: [number, number][], zs: number, seg = 14) {
  const g = new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), lp(seg, 7));
  g.scale(1, 1, zs);
  return g;
}

/** Front surface of the chest at height y (chest bone space): how far forward it is. */
export function chestFront(b: Body, y: number) {
  const c = b.chest, t = (y - c.y) / c.ry;
  return c.rz * Math.sqrt(Math.max(0, 1 - t * t));
}
/** Front surface of the waist at height y (spine bone space). */
export function waistFront(b: Body, y: number) {
  const [w0, w1, w2] = b.waist, k = clamp(y / b.SC, 0, 1);
  const rad = k < 0.45 ? lerp(w0, w1, k / 0.45) : lerp(w1, w2, (k - 0.45) / 0.55);
  return rad * b.waistZ;
}
