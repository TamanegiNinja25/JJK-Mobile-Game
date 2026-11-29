// What goes over a humanoid's body: coats, collars, hoods and skirts; the head and face; accessories and weapons.
import { Body, S0, lp, shell2, panel, headGeo, chestFront, waistFront } from './humanoidShape';
import * as THREE from 'three';
import { G, V3 } from '../geo';
import { TAU } from '../../core/util';
import { darken, lighten } from './colors';

/** Coats, collars, buttons, hoods, lapels, skirts and sashes: what the outfit adds over the body. */
export function outfit(b: Body) {
  const { r, spec, S, W } = b;
  const o = spec.outfit;
  const top = spec.top, accent = spec.accent;
  const inner = spec.inner ?? 0x222222;
  const uniform = o.startsWith('uniform');
  const c = b.chest;

  // ---- the coat's skirt: a panel on each thigh (they swing with the legs, so a stride or a kick opens the
  // coat at the front) and one behind the hips
  if (b.coatLen > 0.05 && b.coatLen < b.LU * 0.45) {
    // a jacket that ends just below the hips: a fitted hem, open a little at the front
    const L = b.coatLen + 0.1 * S;
    const [ho, hi] = shell2(panel(b.pelvis.rx * 1.05, b.pelvis.rx * 1.1, L, 0.22, TAU - 0.44, 16, 1), 0.005 * S);
    r.part('hips', ho, top, { pos: [0, 0.07 * S, -0.004 * S], scale: [1, 1, 0.84] });
    r.part('hips', hi, darken(top, 0.55), { pos: [0, 0.07 * S, -0.004 * S], scale: [1, 1, 0.84] });
  } else if (b.coatLen > 0.05) {
    const L = b.coatLen + 0.1 * S;
    const long = b.coatLen > b.LU * 1.2;
    const flare = (long ? 0.08 : 0.05) * W;
    const legCol = o === 'kimono' ? spec.bottom : top;
    const lining = darken(legCol, 0.55);
    const rt = 0.118 * W;
    for (const s of ['L', 'R'] as const) {
      const sx = s === 'L' ? 1 : -1;
      // from just past the middle of the front, round the outer side, to the back
      const t0 = sx > 0 ? -1.12 : -2.2, tl = 3.32;
      const [out, inn] = shell2(panel(rt, rt + flare, L, t0, tl, 20, long ? 4 : 3), 0.006 * S);
      const at: V3 = [sx * 0.006 * W, 0.1 * S, -0.006 * S];
      r.part('legUp' + s, out, legCol, { pos: at });
      r.part('legUp' + s, inn, lining, { pos: at });
    }
    // behind: fills the gap between the two thigh panels
    const br = b.pelvis.rx * 1.1;
    const [out, inn] = shell2(panel(br, br + flare * 1.4, L - 0.03 * S, Math.PI - 0.95, 1.9, 12, 3), 0.006 * S);
    r.part('hips', out, legCol, { pos: [0, 0.04 * S, -0.008 * S] });
    r.part('hips', inn, lining, { pos: [0, 0.04 * S, -0.008 * S] });
  }

  // ---- Jujutsu High: stand-up collar, a placket with gold buttons, a hood, the jacket hem
  if (uniform) {
    const high = o === 'uniformHigh';
    const ch = (high ? 0.125 : 0.058) * S;
    const [co, ci] = shell2(new THREE.CylinderGeometry(0.05 * S0, 0.058 * S0, ch, lp(14, 8), 1, true), 0.005 * S);
    const cy = b.CN + ch / 2 - 0.022 * S;
    r.part('chest', co, top, { pos: [0, cy, -0.008 * S] });
    r.part('chest', ci, darken(top, 0.6), { pos: [0, cy, -0.008 * S] });
    // placket: a dark seam down the front, chest then belly
    const seam = darken(top, 0.55);
    const yTop = b.CS - 0.01 * S;
    r.part('chest', G.box(0.007 * W, yTop - (c.y - c.ry * 0.85), 0.004 * S), seam, { pos: [0.004 * W, (yTop + c.y - c.ry * 0.85) / 2, chestFront(b, c.y) + 0.002 * S] });
    r.part('spine', G.box(0.007 * W, b.SC * 0.9, 0.004 * S), seam, { pos: [0.004 * W, b.SC * 0.5, waistFront(b, b.SC * 0.5) + 0.002 * S] });
    // buttons: three down the chest, two on the belly
    const btn = (bone: string, y: number, z: number) => {
      r.part(bone, G.sphere(0.011 * S0, 8, 6), accent, { pos: [0.012 * W, y, z + 0.005 * S], glow: 0.25 });
      r.part(bone, G.torus(0.006 * S0, 0.0018 * S0, 3, 8), darken(accent, 0.55), { pos: [0.012 * W, y, z + 0.0145 * S] });
    };
    for (let i = 0; i < 3; i++) { const y = b.CS - 0.035 * S - i * 0.075 * S; btn('chest', y, chestFront(b, y)); }
    for (let i = 0; i < 2; i++) { const y = b.SC * (0.72 - i * 0.48); btn('spine', y, waistFront(b, y)); }
    if (o === 'uniformSkirt') {
      // a short jacket over the skirt: its hem flares at the hips
      const [ho, hi] = shell2(panel(b.pelvis.rx * 1.06, b.pelvis.rx * 1.2, 0.1 * S, 0, TAU, 14, 1), 0.005 * S);
      r.part('hips', ho, top, { pos: [0, 0.03 * S, -0.004 * S] });
      r.part('hips', hi, darken(top, 0.6), { pos: [0, 0.03 * S, -0.004 * S] });
    }
  }
  const hood = spec.hood ?? (o === 'uniformHood' ? inner : o === 'uniform' ? true : false);
  if (hood !== false) {
    const hc = hood === true ? top : hood;
    // the hood's edge runs right round the collar, dipping at the front
    const rim = new THREE.TorusGeometry(0.068 * S0, 0.022 * S0, lp(6, 4), lp(18, 10));
    rim.rotateX(Math.PI / 2 + 0.3);
    r.part('chest', rim, hc, { pos: [0, b.CN - 0.004 * S, -0.016 * S] });
    // the hood itself lies folded on the upper back
    r.part('chest', G.ellipsoid(0.112 * W, 0.085 * S, 0.05 * W, 12, 8), hc, { pos: [0, b.CN - 0.1 * S, -c.rz - 0.022 * W], rot: [0.22, 0, 0] });
    r.part('chest', G.ellipsoid(0.07 * W, 0.045 * S, 0.026 * W, 10, 6), darken(hc, 0.55), { pos: [0, b.CN - 0.065 * S, -c.rz - 0.04 * W], rot: [0.5, 0, 0] });
  }

  // ---- suits: lapels over a white shirt, a tie, the jacket hem
  if (o === 'suit') {
    const lap = darken(top, 0.86);
    r.part('chest', G.box(0.075 * W, c.ry * 1.0, 0.006 * S), 0xf2f0ea, { pos: [0, c.y + c.ry * 0.38, chestFront(b, c.y + c.ry * 0.38) - 0.002 * S], rot: [-0.16, 0, 0] });
    for (const sx of [1, -1]) r.part('chest', G.box(0.036 * W, c.ry * 1.2, 0.008 * S), lap, { pos: [sx * 0.05 * W, c.y + c.ry * 0.22, chestFront(b, c.y + c.ry * 0.1) + 0.005 * S], rot: [-0.12, 0, -sx * 0.3] });
    for (let i = 0; i < 2; i++) { const y = b.SC * (0.62 - i * 0.4); r.part('spine', G.sphere(0.009 * S0, 6, 5), darken(top, 0.6), { pos: [0, y, waistFront(b, y) + 0.004 * S] }); }
  }
  if (spec.extras?.includes('tie') || o === 'suit') {
    if (spec.extras?.includes('tie')) {
      // Nanami's tie is leopard print: dark rosettes over the base colour
      const leopard = spec.extras.includes('leopardTie');
      r.part('chest', G.box(0.028 * W, c.ry * 1.05, 0.012 * S), inner, {
        pos: [0, c.y + c.ry * 0.18, chestFront(b, c.y + c.ry * 0.18) + 0.011 * S], rot: [-0.14, 0, 0],
        colorFn: leopard ? (x, y, _z, col) => { if (Math.sin(x * 330 + y * 77) * Math.sin(y * 180) > 0.35) col.setHex(0x2a1a10); } : undefined,
      });
      r.part('chest', G.box(0.03 * W, 0.022 * S, 0.016 * S), inner, { pos: [0, b.CS - 0.03 * S, chestFront(b, b.CS - 0.03 * S) + 0.013 * S] });
    }
  }
  // ---- a lab coat: open down the front over a dark top
  if (o === 'labcoat') {
    r.part('chest', G.box(0.08 * W, c.ry * 1.3, 0.008 * S), inner, { pos: [0, c.y + c.ry * 0.1, chestFront(b, c.y) + 0.001 * S] });
    r.part('spine', G.box(0.07 * W, b.SC, 0.008 * S), inner, { pos: [0, b.SC * 0.5, waistFront(b, b.SC * 0.5) + 0.001 * S] });
    for (const sx of [1, -1]) r.part('chest', G.box(0.045 * W, c.ry * 1.25, 0.012 * S), lighten(top, 1.02), { pos: [sx * 0.058 * W, c.y + c.ry * 0.05, chestFront(b, c.y) + 0.004 * S], rot: [-0.05, 0, sx * 0.2] });
  }
  // ---- robes and kimonos: a crossed collar, an obi sash, wide sleeves
  if (o === 'robe' || o === 'kimono') {
    const trim = o === 'kimono' ? (spec.inner ?? accent) : inner;
    for (const sx of [1, -1]) r.part('chest', G.box(0.03 * W, c.ry * 1.5, 0.012 * S), trim, { pos: [sx * 0.042 * W, c.y + c.ry * 0.28, chestFront(b, c.y + c.ry * 0.1) + 0.004 * S], rot: [-0.12, 0, -sx * 0.4] });
    r.part('spine', G.cyl(b.waist[0] * 1.06, b.waist[0] * 1.08, 0.085 * S, 16), accent, { pos: [0, 0.045 * S, 0], scale: [1, 1, b.waistZ + 0.04] });
    for (const s of ['L', 'R'] as const) {
      const [so, si] = shell2(panel(b.arm[2] + 0.02 * W, b.arm[2] + 0.075 * W, b.AL * 0.78, 0, TAU, 12, 1), 0.005 * S);
      r.part('armLow' + s, so, top, { pos: [0, -0.02 * S, -0.012 * S] });
      r.part('armLow' + s, si, darken(top, 0.6), { pos: [0, -0.02 * S, -0.012 * S] });
    }
  }
  // ---- Mahito: a patchwork shirt held together with seams
  if (o === 'patchwork') {
    const seam = 0x5a5a6a;
    for (let i = 0; i < 4; i++) r.part('chest', G.box(0.06 * W, 0.004 * S, 0.004 * S), seam, { pos: [0.03 * W, c.y + c.ry * (0.5 - i * 0.3), chestFront(b, c.y + c.ry * (0.5 - i * 0.3)) + 0.002 * S], rot: [0, 0, 0.5] });
    r.part('chest', G.box(0.004 * W, c.ry * 1.4, 0.004 * S), seam, { pos: [0.03 * W, c.y, chestFront(b, c.y) + 0.002 * S] });
    r.part('spine', G.box(0.09 * W, 0.004 * S, 0.004 * S), seam, { pos: [-0.02 * W, b.SC * 0.5, waistFront(b, b.SC * 0.5) + 0.002 * S], rot: [0, 0, -0.3] });
  }
  // ---- casual: an open shirt collar
  if (o === 'casual' && spec.hood === undefined) {
    r.part('chest', G.torus(0.052 * S0, 0.012 * S0, 4, 12), darken(top, 0.85), { pos: [0, b.CN - 0.018 * S, -0.004 * S], rot: [Math.PI / 2 + 0.25, 0, 0] });
  }
  // ---- a pleated skirt (uniform skirts)
  if (o === 'uniformSkirt') {
    const L = 0.36 * S;
    const [so, si] = shell2(panel(b.pelvis.rx * 1.02, b.pelvis.rx * 1.75, L, 0, TAU, 16, 1), 0.005 * S);
    const pleat = darken(spec.bottom, 0.72);
    r.part('hips', so, spec.bottom, { pos: [0, 0.035 * S, 0], colorFn: (x, _y, z, col) => { if (Math.sin(Math.atan2(x, z) * 8) > 0.55) col.setHex(pleat); } });
    r.part('hips', si, darken(spec.bottom, 0.5), { pos: [0, 0.035 * S, 0] });
  }
}

export function head(b: Body) {
  const { r, spec, S } = b;
  const skin = spec.skin;
  const nr = (b.fem ? 0.034 : 0.04) * S0 * (0.85 + 0.15 * (spec.bulk ?? 1));
  r.part('neck', G.cyl(nr * 0.95, nr * 1.08, b.NH + 0.07 * S, 12), skin, { pos: [0, (b.NH + 0.07 * S) / 2 - 0.02 * S, 0], smooth: true });
  r.part('head', headGeo(b.hr), skin, { pos: b.hc, smooth: true });
  // ears
  for (const sx of [1, -1]) r.part('head', G.ellipsoid(0.15 * b.hr, 0.27 * b.hr, 0.11 * b.hr, 8, 6), skin, { pos: [sx * b.hr * 0.86, b.hc[1] - b.hr * 0.16, b.hc[2] - b.hr * 0.06], rot: [0, sx * 0.35, 0], smooth: true, ink: 0.5 });
}

/** Eyes, brows, nose and mouth, and the marks on a face (scars, stitches, Sukuna's eyes, glasses, masks). */
export function face(b: Body) {
  const { r, spec, hr, hc, eyeX, eyeY, eyeZ, fk } = b;
  const skin = spec.skin;
  const glasses = spec.glasses ?? 'none';
  const ex = spec.extras ?? [];
  if (glasses !== 'blindfold') {
    // eye shape: how open the eye is, how the lash line slants, and how heavy it is
    const shape = spec.eyeShape ?? 'round';
    const ey = shape === 'sharp' ? 0.78 : shape === 'narrow' ? 0.6 : shape === 'tired' ? 0.8 : 1;
    // positive: inner corners low (a hard stare); negative: inner corners high (soft, worried, tired)
    const slant = shape === 'sharp' ? 0.14 : shape === 'narrow' ? 0.24 : shape === 'tired' ? -0.18 : -0.08;
    const browTilt = shape === 'sharp' ? 0.16 : shape === 'narrow' ? 0.24 : shape === 'tired' ? -0.1 : 0;
    const glow = ex.includes('cursedEyes') ? 0.55 : 0.12;
    for (const sx of [1, -1]) {
      const yaw = sx * 0.32, eb = sx === 1 ? 'eyeL' : 'eyeR';
      // eyeball, iris, pupil and highlight ride the eye bone
      r.part(eb, G.ellipsoid(hr * 0.2, hr * 0.13 * ey, hr * 0.07, 12, 8), 0xf9f7f2, { rot: [0, yaw, 0], smooth: true });
      r.part(eb, G.ellipsoid(hr * 0.122, hr * 0.122 * Math.max(0.8, ey), hr * 0.06, 12, 8), spec.eyes, { pos: [-sx * hr * 0.012, -hr * 0.006, hr * 0.022], rot: [0, yaw, 0], smooth: true, glow, topColor: darken(spec.eyes, 0.5) });
      r.part(eb, G.ellipsoid(hr * 0.058, hr * 0.078 * Math.max(0.8, ey), hr * 0.035, 8, 6), 0x08080e, { pos: [-sx * hr * 0.016, -hr * 0.008, hr * 0.04], rot: [0, yaw, 0], smooth: true });
      r.part(eb, G.sphere(hr * 0.03, 6, 4), 0xffffff, { pos: [-sx * hr * 0.03 + hr * 0.035, hr * 0.045 * ey, hr * 0.06], glow: 0.3 });
      // upper lash line (stays put, so a closed eye reads as a line); its slant carries the expression
      const lidY = hr * 0.125 * ey;
      r.part('head', G.box(hr * 0.46, hr * 0.045, hr * 0.05), 0x15121a, { pos: [sx * eyeX, eyeY + lidY, eyeZ + hr * 0.025], rot: [0, yaw, sx * slant] });
      // the outer corner flicks out a little
      r.part('head', G.box(hr * 0.12, hr * 0.032, hr * 0.04), 0x15121a, { pos: [sx * (eyeX + hr * 0.22), eyeY + lidY - hr * 0.035, eyeZ - hr * 0.035], rot: [0, yaw * 1.5, sx * (slant - 0.55)] });
      // a soft lower lash
      r.part('head', G.box(hr * 0.28, hr * 0.018, hr * 0.03), darken(skin, 0.62), { pos: [sx * (eyeX + hr * 0.02), eyeY - hr * 0.12 * ey, eyeZ + hr * 0.008], rot: [0, yaw, sx * 0.08] });
      if (shape === 'tired') r.part('head', G.ellipsoid(hr * 0.21, hr * 0.06, hr * 0.05, 10, 6), darken(skin, 0.86), { pos: [sx * eyeX, eyeY + lidY - hr * 0.04, eyeZ + hr * 0.02], rot: [0, yaw, sx * 0.08] });
      // brow (its bone carries the tilt)
      r.part(sx === 1 ? 'browL' : 'browR', G.box(hr * 0.34, hr * 0.045, hr * 0.045), darken(spec.hair, 0.6), { rot: [0, 0, sx * browTilt] });
    }
    if (ex.includes('sukunaMarks')) {
      for (const sx of [1, -1]) {
        // the marks under the eyes, and a second pair of eyes beneath the first
        r.part('head', G.box(hr * 0.3, hr * 0.05, hr * 0.05), 0x8a0d18, { pos: [sx * eyeX, eyeY - hr * 0.33, eyeZ - hr * 0.01], rot: [0, sx * 0.32, 0] });
        r.part('head', G.ellipsoid(hr * 0.12, hr * 0.06, hr * 0.05), 0xff2a3a, { pos: [sx * (eyeX + hr * 0.1), eyeY - hr * 0.2, eyeZ - hr * 0.05], rot: [0, sx * 0.45, 0], glow: 1.5 });
      }
    }
  }
  // nose
  r.part('head', G.ellipsoid(hr * 0.065, hr * 0.13, hr * 0.07, 6, 5), darken(skin, 0.92), { pos: [0, hc[1] - hr * 0.36, hc[2] + hr * 0.84], rot: [0.3, 0, 0], smooth: true });
  r.part('head', G.ellipsoid(hr * 0.055, hr * 0.045, hr * 0.05, 6, 5), darken(skin, 0.86), { pos: [0, hc[1] - hr * 0.45, hc[2] + hr * 0.88], smooth: true });
  if (ex.includes('surgicalMask')) {
    r.part('head', G.ellipsoid(hr * 0.66, hr * 0.42, hr * 0.38, 12, 8), 0xf2f2ee, { pos: [0, hc[1] - hr * 0.6, hc[2] + hr * 0.5], smooth: true });
    for (const sx of [1, -1]) r.part('head', G.box(0.008 * fk, 0.008 * fk, hr * 0.9), 0xd8d8d0, { pos: [sx * hr * 0.66, hc[1] - hr * 0.42, hc[2]], rot: [0, sx * 0.3, 0] });
  }
  if (!ex.includes('collar') && !ex.includes('mask') && !ex.includes('surgicalMask')) {
    r.part('mouth', G.box(hr * 0.26, hr * 0.035, hr * 0.04), 0x6a2a2a);
  }
  if (glasses === 'round' || glasses === 'shades' || glasses === 'goggles') {
    const lens = glasses === 'shades' ? 0x101014 : glasses === 'goggles' ? 0x2a2c34 : 0x9ad8ff;
    for (const sx of [1, -1]) {
      r.part('head', G.torus(hr * 0.2, hr * 0.03, 5, 14), 0x222228, { pos: [sx * eyeX, eyeY, eyeZ + hr * 0.15], rot: [0, sx * 0.2, 0] });
      r.part('head', G.ellipsoid(hr * 0.19, glasses === 'goggles' ? hr * 0.13 : hr * 0.18, hr * 0.025, 10, 6), lens, { pos: [sx * eyeX, eyeY, eyeZ + hr * 0.15], rot: [0, sx * 0.2, 0], glow: glasses === 'round' ? 0.25 : 0.05 });
      // arms back to the ears
      r.part('head', G.box(hr * 0.02, hr * 0.03, hr * 0.85), 0x222228, { pos: [sx * hr * 0.8, eyeY + hr * 0.02, hc[2] + hr * 0.4] });
    }
    r.part('head', G.box(hr * 0.24, hr * 0.03, hr * 0.03), 0x222228, { pos: [0, eyeY + hr * 0.04, eyeZ + hr * 0.17] });
  }
  if (glasses === 'blindfold') {
    r.part('head', G.cyl(hr * 0.96, hr * 0.98, hr * 0.42, 18, false), 0x111116, { pos: [0, eyeY + hr * 0.04, hc[2] - hr * 0.01], scale: [0.96, 1, 1.0] });
  }
  if (ex.includes('eyepatch')) r.part('head', G.ellipsoid(hr * 0.22, hr * 0.22, hr * 0.06), 0x111111, { pos: [eyeX, eyeY, eyeZ + hr * 0.12] });
  if (ex.includes('collar') || ex.includes('mask')) {
    // a high zipped collar over the mouth (Inumaki), or a mask over the lower face
    r.part('head', G.cyl(hr * 0.86, hr * 0.74, hr * 0.78, 16, false), ex.includes('mask') ? 0x1a1a1a : spec.top, { pos: [0, hc[1] - hr * 0.72, hc[2] + hr * 0.04] });
  }
  if (ex.includes('facescar') || ex.includes('scars')) r.part('head', G.box(hr * 0.05, hr * 0.5, hr * 0.04), darken(skin, 0.6), { pos: [-eyeX - hr * 0.06, eyeY - hr * 0.08, eyeZ + hr * 0.02], rot: [0, -0.3, 0.3] });
  if (ex.includes('goatee')) {
    r.part('head', G.ellipsoid(hr * 0.22, hr * 0.2, hr * 0.12, 8, 6), darken(spec.hair, 0.9), { pos: [0, hc[1] - hr * 0.98, hc[2] + hr * 0.62] });
    r.part('head', G.box(hr * 0.42, hr * 0.05, hr * 0.05), darken(spec.hair, 0.9), { pos: [0, hc[1] - hr * 0.62, hc[2] + hr * 0.76] });
  }
  if (ex.includes('eyeBags')) for (const sx of [1, -1]) r.part('head', G.box(hr * 0.26, hr * 0.03, hr * 0.03), darken(skin, 0.68), { pos: [sx * eyeX, eyeY - hr * 0.2, eyeZ + hr * 0.02], rot: [0, sx * 0.32, sx * -0.12] });
  if (ex.includes('mole')) r.part('head', G.sphere(hr * 0.035, 5, 4), 0x2a1a18, { pos: [-eyeX - hr * 0.06, eyeY - hr * 0.3, eyeZ - hr * 0.02], smooth: true });
  if (ex.includes('zipper')) {
    r.part('head', G.box(hr * 0.05, hr * 0.6, hr * 0.05), 0xb8bcc4, { pos: [0, hc[1] - hr * 0.72, hc[2] + hr * 0.86] });
    r.part('head', G.box(hr * 0.12, hr * 0.13, hr * 0.06), 0xd8dce4, { pos: [0, hc[1] - hr * 0.42, hc[2] + hr * 0.88] });
  }
  if (ex.includes('hairpin')) {
    for (let i = 0; i < 2; i++) r.part('head', G.box(hr * 0.32, hr * 0.065, hr * 0.065), 0xe8d06a, { pos: [-hr * 0.62, hc[1] + hr * (0.55 - i * 0.14), hc[2] + hr * 0.7], rot: [0, -0.5, 0.4], glow: 0.15 });
  }
  if (ex.includes('bloodStripe')) r.part('head', G.box(hr * 1.45, hr * 0.12, hr * 0.06), 0x5a0e16, { pos: [0, eyeY - hr * 0.2, eyeZ + hr * 0.02] });
  if (ex.includes('browStitch')) {
    // Kenjaku: the stitched seam across the forehead
    r.part('head', G.box(hr * 1.3, hr * 0.035, hr * 0.04), 0x3a2a2a, { pos: [0, eyeY + hr * 0.6, eyeZ - hr * 0.12], rot: [-0.32, 0, 0] });
    for (let i = 0; i < 7; i++) r.part('head', G.box(hr * 0.03, hr * 0.13, hr * 0.04), 0x3a2a2a, { pos: [-hr * 0.55 + i * hr * 0.18, eyeY + hr * 0.6, eyeZ - hr * 0.1], rot: [-0.32, 0, 0] });
  }
  if (ex.includes('stitches')) {
    for (let i = 0; i < 6; i++) r.part('head', G.box(hr * 0.13, hr * 0.028, hr * 0.028), 0x2a2030, { pos: [-hr * 0.42 + i * hr * 0.055, eyeY - hr * 0.08 - i * hr * 0.13, eyeZ + hr * 0.04 - i * hr * 0.02], rot: [0, 0, 0.6] });
    r.part('head', G.box(hr * 0.035, hr * 0.9, hr * 0.035), 0x2a2030, { pos: [-hr * 0.4, eyeY - hr * 0.3, eyeZ + hr * 0.02], rot: [0, 0, 0.5] });
  }
  if (ex.includes('stubble')) r.part('head', G.ellipsoid(hr * 0.58, hr * 0.42, hr * 0.46, 10, 6), darken(skin, 0.8), { pos: [0, hc[1] - hr * 0.72, hc[2] + hr * 0.3] });
  if (ex.includes('piercings')) {
    for (const sx of [1, -1]) for (let i = 0; i < 2; i++) r.part('head', G.torus(hr * 0.06, hr * 0.018, 4, 8), 0xd8dce4, { pos: [sx * hr * 0.92, hc[1] - hr * (0.2 + i * 0.16), hc[2] - hr * 0.04], rot: [0, Math.PI / 2, 0], glow: 0.3 });
  }
  if (ex.includes('secondFace')) {
    // Heian-era Sukuna: a second face grown over the right side of the head
    const fx = -hr * 0.72, fz = hc[2] + hr * 0.58;
    r.part('head', G.ellipsoid(hr * 0.36, hr * 0.5, hr * 0.2, 10, 8), darken(skin, 0.9), { pos: [fx, hc[1] - hr * 0.08, fz], rot: [0, -0.9, 0] });
    for (const dy of [0.1, -0.06]) r.part('head', G.ellipsoid(hr * 0.12, hr * 0.06, hr * 0.045), 0xff2a3a, { pos: [fx - hr * 0.08, hc[1] + hr * dy, fz + hr * 0.18], rot: [0, -0.9, 0], glow: 1.4 });
    r.part('head', G.box(hr * 0.28, hr * 0.045, hr * 0.045), 0x4a0a10, { pos: [fx - hr * 0.12, hc[1] - hr * 0.36, fz + hr * 0.16], rot: [0, -0.9, 0] });
  }
  if (ex.includes('fourEyes')) {
    // Tengen: a second, smaller pair of eyes above the first
    for (const sx of [1, -1]) {
      r.part('head', G.ellipsoid(hr * 0.13, hr * 0.15, hr * 0.06, 10, 6), 0xf9f7f2, { pos: [sx * eyeX * 0.8, eyeY + hr * 0.5, eyeZ - hr * 0.08], rot: [0, sx * 0.3, 0], smooth: true });
      r.part('head', G.ellipsoid(hr * 0.07, hr * 0.09, hr * 0.045, 8, 6), 0x2a2a3a, { pos: [sx * eyeX * 0.8, eyeY + hr * 0.5, eyeZ - hr * 0.02], rot: [0, sx * 0.3, 0], glow: 0.2 });
    }
  }
  if (ex.includes('lipScar')) r.part('head', G.box(hr * 0.035, hr * 0.26, hr * 0.04), darken(skin, 0.55), { pos: [hr * 0.09, hc[1] - hr * 0.74, hc[2] + hr * 0.72], rot: [0, 0, -0.2] });
}

/** Accessories and what a character carries: weapons in hand, the polearm, Toji's worm, a scarf, a stole. */
export function extras(b: Body) {
  const { r, spec, S, W } = b;
  const ex = spec.extras ?? [];
  const c = b.chest;
  if (ex.includes('backPolearm')) {
    // Maki: a cursed polearm slung across her back
    const z = -c.rz - 0.03 * W;
    r.part('chest', G.cyl(0.014 * S0, 0.014 * S0, 1.55 * S0, 6), 0x5a3a24, { pos: [0, c.y, z], rot: [0, 0, 0.7] });
    const ux = -Math.sin(0.7), uy = Math.cos(0.7);
    r.part('chest', G.cone(0.03 * S0, 0.26 * S0, 4), 0xc8ccd4, { pos: [ux * 0.9 * S0, c.y + uy * 0.9 * S0, z], rot: [0, 0, 0.7], glow: 0.08 });
    r.part('chest', G.box(0.04 * S0, 0.06 * S0, 0.04 * S0), 0x2a2a30, { pos: [ux * 0.74 * S0, c.y + uy * 0.74 * S0, z], rot: [0, 0, 0.7] });
    // the strap across the chest
    r.part('chest', G.box(0.026 * W, c.ry * 2.2, 0.012 * S), 0x3a2a20, { pos: [0, c.y + 0.01 * S, chestFront(b, c.y) + 0.006 * S], rot: [-0.1, 0, -0.7] });
  }
  if (ex.includes('bandage')) {
    r.part('armUpL', G.cyl(b.arm[0] * 1.15, b.arm[0] * 1.15, 0.1 * S, 10), 0xf4f0e8, { pos: [0, -0.12 * S, 0] });
    r.part('armUpL', G.box(0.026 * S0, 0.045 * S0, 0.016 * S0), 0xc02a2a, { pos: [0.018 * S0, -0.1 * S, b.arm[0] * 1.15] });
  }
  if (ex.includes('bellyMouth')) {
    r.part('spine', G.ellipsoid(b.waist[1] * 0.55, 0.045 * S, 0.03 * W, 12, 6), 0x3a0810, { pos: [0, b.SC * 0.35, waistFront(b, b.SC * 0.35)], glow: 0.2 });
    for (let i = 0; i < 6; i++) r.part('spine', G.cone(0.011 * S0, 0.032 * S0, 4), 0xf4efe0, { pos: [(i - 2.5) * b.waist[1] * 0.16, b.SC * 0.35 + 0.025 * S, waistFront(b, b.SC * 0.35) + 0.01 * S], rot: [Math.PI, 0, 0] });
  }
  if (ex.includes('scarf')) {
    const col = spec.inner ?? 0x8a2a2a;
    r.part('neck', G.torus(0.06 * S0, 0.026 * S0, 6, 14), col, { pos: [0, -0.01 * S, 0.006 * S], rot: [Math.PI / 2, 0, 0] });
    r.part('chest', G.box(0.07 * W, 0.24 * S, 0.026 * S), col, { pos: [0.06 * W, b.CS - 0.1 * S, chestFront(b, b.CS - 0.1 * S) + 0.012 * S], rot: [0.12, 0, 0.12] });
  }
  if (ex.includes('ring')) r.part('handL', G.torus(0.012 * S0, 0.004 * S0, 4, 8), 0xd8dce4, { pos: [-0.008 * S0, -0.07 * S0, 0.018 * S0], rot: [Math.PI / 2, 0, 0], glow: 0.6 });
  // held weapons for NPCs and human bosses (the player's weapon is attached separately)
  if (ex.includes('katana')) {
    r.part('handR', G.cyl(0.016 * S0, 0.018 * S0, 0.24 * S0, 6), 0x1a1a22, { pos: [0, -0.06 * S0, 0.02 * S0], rot: [Math.PI / 2, 0, 0] });
    r.part('handR', G.box(0.09 * S0, 0.018 * S0, 0.036 * S0), 0x8a7a4a, { pos: [0, -0.06 * S0, 0.15 * S0], rot: [Math.PI / 2, 0, 0] });
    r.part('handR', G.box(0.028 * S0, 0.008 * S0, 0.82 * S0), 0xe8ecf4, { pos: [0, -0.06 * S0, 0.57 * S0], glow: 0.15 });
  }
  if (ex.includes('gavel')) {
    r.part('handR', G.cyl(0.016 * S0, 0.02 * S0, 0.5 * S0, 6), 0x5a3a24, { pos: [0, -0.06 * S0, 0.18 * S0], rot: [Math.PI / 2, 0, 0] });
    r.part('handR', G.cyl(0.065 * S0, 0.065 * S0, 0.22 * S0, 10), 0x7a5232, { pos: [0, -0.06 * S0, 0.44 * S0], rot: [0, 0, Math.PI / 2] });
    for (const sx of [-1, 1]) r.part('handR', G.cyl(0.07 * S0, 0.07 * S0, 0.022 * S0, 10), 0xd8b04a, { pos: [sx * 0.1 * S0, -0.06 * S0, 0.44 * S0], rot: [0, 0, Math.PI / 2], glow: 0.2 });
  }
  if (ex.includes('staff')) {
    r.part('handR', G.cyl(0.018 * S0, 0.018 * S0, 1.5 * S0, 6), 0x2a3a5a, { pos: [0, -0.06 * S0, 0.1 * S0], rot: [Math.PI / 2, 0, 0] });
    for (const z of [-0.62, 0.82]) r.part('handR', G.cyl(0.028 * S0, 0.028 * S0, 0.08 * S0, 6), 0x6adfff, { pos: [0, -0.06 * S0, z * S0], rot: [Math.PI / 2, 0, 0], glow: 0.9 });
  }
  if (ex.includes('scissors')) {
    for (const sx of [-1, 1]) r.part('handR', G.box(0.018 * S0, 0.008 * S0, 0.7 * S0), 0xc8ccd4, { pos: [sx * 0.018 * S0, -0.06 * S0, 0.38 * S0], rot: [0, sx * 0.12, 0], glow: 0.1 });
    r.part('handR', G.torus(0.036 * S0, 0.011 * S0, 5, 10), 0x3a1a1a, { pos: [0, -0.06 * S0, 0.0], rot: [Math.PI / 2, 0, 0] });
  }
  if (ex.includes('wormCurse')) {
    // Toji's inventory curse, coiled around his shoulders
    for (let i = 0; i < 12; i++) {
      // round the neck and down across the chest, like a sash
      const a = -1.5 + i * 0.32;
      const rr = b.SW * 0.82 + 0.02 * W, y = b.CS + 0.035 * S - Math.max(0, i - 6) * 0.045 * S;
      r.part('chest', G.sphere((0.036 - i * 0.0012) * S0, 8, 6), i % 2 ? 0x8a6aa0 : 0x7a5a90, { pos: [Math.sin(a) * rr * (i > 6 ? 0.8 : 1), y, Math.cos(a) * c.rz * 1.25 - 0.01 * S], smooth: true });
    }
    r.part('chest', G.sphere(0.022 * S0, 6, 4), 0xffd23a, { pos: [Math.sin(-1.5) * (b.SW * 0.82 + 0.02 * W), b.CS + 0.06 * S, Math.cos(-1.5) * c.rz * 1.25 + 0.012 * S], glow: 1.2 });
  }
  if (ex.includes('kesa')) {
    // a monk's stole draped over one shoulder (Geto)
    r.part('chest', G.box(0.08 * W, c.ry * 2.6, 0.026 * S), spec.accent, { pos: [0.04 * W, c.y + 0.02 * S, chestFront(b, c.y) + 0.012 * S], rot: [0.05, 0, -0.5] });
    r.part('chest', G.box(0.08 * W, c.ry * 2.3, 0.026 * S), spec.accent, { pos: [-0.02 * W, c.y + 0.02 * S, -c.rz - 0.012 * S], rot: [-0.05, 0, -0.5] });
  }
}
