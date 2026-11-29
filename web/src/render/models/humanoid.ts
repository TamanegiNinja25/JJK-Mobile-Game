// Parametric anime-style humanoid: one builder drives every sorcerer and NPC.
//
// Since 2.7.9 bodies have realistic proportions, about seven heads tall, instead of the old chibi
// build: long legs, a waist, shoulders and a neck, and a smaller head with a tapered jaw and an
// anime face sized to it. Jujutsu High uniforms are long coats with a stand-up collar, a row of
// buttons and a hood. The skirts of coats, robes and kimonos are panels that swing with each thigh,
// so a kick opens the coat instead of passing through it. Hair is layered strands (see hair.ts).
// Every character keeps the overall height it had, so collisions, cameras and health bars still fit.
import * as THREE from 'three';
import { G } from '../geo';
import { RigBuilder, RigModel } from '../rig';
import { darken } from './colors';
import { buildHair } from './hair';
import { Body, measure, S0, lathe } from './humanoidShape';
import { outfit, head, face, extras } from './humanoidOutfit';
import { HumanoidAnimator } from './humanoidAnim';

export { HumanoidAnimator, ACTION_TIMING } from './humanoidAnim';
export type { ActionName } from './humanoidAnim';

export { darken, lighten } from './colors';

export type HairStyle =
  | 'yuji' | 'megumi' | 'nobara' | 'gojo' | 'nanami' | 'maki' | 'inumaki' | 'shoko' | 'todo'
  | 'yaga' | 'ijichi' | 'junpei' | 'meimei' | 'mahito' | 'geto' | 'miwa' | 'bald' | 'short' | 'bun' | 'long'
  | 'bob' | 'choso' | 'yuta' | 'naoya' | 'pompadour' | 'kashimo' | 'uro' | 'mai' | 'sukunaBack' | 'toji' | 'kamo'
  | 'hakari' | 'uraume' | 'kenjaku';

export type Outfit = 'uniform' | 'uniformHood' | 'uniformSkirt' | 'suit' | 'labcoat' | 'casual' | 'robe' | 'tank' | 'patchwork' | 'kimono' | 'uniformHigh';

export interface HumanoidSpec {
  skin: number;
  hair: number;
  hairStyle: HairStyle;
  eyes: number;
  outfit: Outfit;
  top: number;          // jacket / shirt colour
  bottom: number;       // trousers / skirt colour
  accent: number;       // buttons, trims
  shoes: number;
  inner?: number;       // hood / shirt / tie colour
  height?: number;      // 1 = standard
  bulk?: number;        // 1 = standard build
  head?: number;        // head size multiplier
  glasses?: 'round' | 'goggles' | 'shades' | 'blindfold' | 'none';
  extras?: ('scars' | 'stitches' | 'collar' | 'tie' | 'braid' | 'eyepatch' | 'mask' | 'facescar' | 'sukunaMarks' | 'cursedEyes' | 'gloves' | 'bloodStripe' | 'browStitch' | 'bandage'
    | 'goatee' | 'leopardTie' | 'eyeBags' | 'mole' | 'backPolearm' | 'hairpin' | 'zipper'
    | 'katana' | 'gavel' | 'staff' | 'stubble' | 'piercings' | 'secondFace' | 'bellyMouth' | 'ring' | 'scarf' | 'wristMarks'
    | 'lipScar' | 'wormCurse' | 'kesa' | 'scissors' | 'longCoat' | 'fourEyes' | 'surgicalMask')[];
  outline?: number;
  /** silhouette, so characters aren't one body in different colours: leg length and shoulder width */
  legs?: number;
  shoulders?: number;
  /** eye shape: round (open, young), sharp (focused), narrow (cold, menacing), tired (heavy lids) */
  eyeShape?: 'round' | 'sharp' | 'narrow' | 'tired';
  /** a woman's build: narrower shoulders, a waist, wider hips */
  fem?: boolean;
  /** how far a coat, robe or kimono reaches below the hips: 0 hip length, 1 the knee, 2 the ankle (each outfit has its own default) */
  coat?: number;
  /** a hood hanging behind the collar: its colour, or true for the coat's own */
  hood?: number | boolean;
}

export interface Humanoid extends RigModel {
  spec: HumanoidSpec;
  /** bone used for weapons in the right hand */
  hand: THREE.Bone;
  handL: THREE.Bone;
  anim: HumanoidAnimator;
  /** size of the face against the old chibi head (expressions scale their moves by it) */
  faceK: number;
}

// ------------------------------------------------------------------ the builder

export function buildHumanoid(spec: HumanoidSpec): Humanoid {
  const r = new RigBuilder();
  const b = measure(r, spec);
  skeleton(b);
  torso(b);
  limbs(b);
  outfit(b);
  head(b);
  // eyes, brows, nose, mouth and the marks on a face get a fine ink line: the full one swallows them
  r.ink = 0.32;
  face(b);
  r.ink = undefined;
  extras(b);
  // every hair part on the head gets the anime sheen: a light band across the crown
  r.partDefaults = { bone: 'head', o: { shine: { y: b.hc[1] + b.hr * 0.72, band: b.hr * 0.16, k: 0.3 } } };
  buildHair(r, spec, b.hr, b.hc);
  r.partDefaults = null;

  const model = r.build({ outline: spec.outline ?? 0.016 });
  const hm = model as Humanoid;
  hm.spec = spec;
  hm.hand = model.bones.handR;
  hm.handL = model.bones.handL;
  hm.faceK = b.fk;
  hm.anim = new HumanoidAnimator(hm);
  return hm;
}

function skeleton(b: Body) {
  const { r, S } = b;
  r.bone('hips', 'root', [0, b.hipY, 0]);
  r.bone('spine', 'hips', [0, 0.05 * S, 0]);
  r.bone('chest', 'spine', [0, b.SC, 0]);
  r.bone('neck', 'chest', [0, b.CN, -0.008 * S]);
  r.bone('head', 'neck', [0, b.NH, 0.006 * S]);
  // face bones: eyes close (blink, smile), brows tilt, the mouth opens — for dialogue art and talking
  for (const s of ['L', 'R'] as const) {
    const sx = s === 'L' ? 1 : -1;
    r.bone('eye' + s, 'head', [sx * b.eyeX, b.eyeY, b.eyeZ]);
    r.bone('brow' + s, 'head', [sx * b.eyeX * 1.04, b.eyeY + b.hr * 0.3, b.eyeZ - b.hr * 0.01], [0, sx * 0.3, sx * 0.1]);
  }
  r.bone('mouth', 'head', [0, b.hc[1] - b.hr * 0.74, b.hc[2] + b.hr * 0.71]);
  for (const s of ['L', 'R'] as const) {
    const sx = s === 'L' ? 1 : -1;
    r.bone('armUp' + s, 'chest', [sx * b.SW, b.CS, -0.006 * S]);
    r.bone('armLow' + s, 'armUp' + s, [0, -b.AU, 0]);
    r.bone('hand' + s, 'armLow' + s, [0, -b.AL, 0]);
    r.bone('legUp' + s, 'hips', [sx * b.hipW, -0.035 * S, 0]);
    r.bone('legLow' + s, 'legUp' + s, [0, -b.LU, 0]);
    r.bone('foot' + s, 'legLow' + s, [0, -b.LL, 0]);
  }
}

function torso(b: Body) {
  const { r, spec, S, W, fem } = b;
  const o = spec.outfit;
  const top = spec.top, bottom = spec.bottom;
  const skin = spec.skin;
  const tank = o === 'tank';
  const coatOver = b.coatLen > 0 || o.startsWith('uniform') || o === 'suit';
  // pelvis: trousers, or the coat over them
  r.part('hips', G.ellipsoid(b.pelvis.rx, b.pelvis.ry, b.pelvis.rz, 14, 9), coatOver ? top : bottom, { pos: [0, -0.012 * S, -0.004 * S] });
  // waist and belly
  const [w0, w1, w2] = b.waist;
  r.part('spine', lathe([[w0 * 0.9, -0.03 * S], [w0, 0], [w1, b.SC * 0.45], [w2, b.SC + 0.03 * S], [w2 * 0.7, b.SC + 0.06 * S]], b.waistZ), top);
  // ribcage and chest
  const c = b.chest;
  r.part('chest', G.ellipsoid(c.rx, c.ry, c.rz, 16, 11), top, { pos: [0, c.y, 0] });
  if (fem) for (const sx of [1, -1]) r.part('chest', G.ellipsoid(0.05 * W, 0.044 * W, 0.034 * W, 12, 8), top, { pos: [sx * 0.054 * W, c.y + 0.014 * S, c.rz * 0.76], smooth: true });
  // the slope from the neck out to the shoulders
  // (a vest stops short of the bare shoulders)
  r.part('chest', G.ellipsoid(tank ? b.SW * 0.72 : b.SW + 0.004 * W, 0.034 * S, 0.074 * W, 14, 7), top, { pos: [0, b.CS - 0.004 * S, -0.012 * S] });
  r.part('chest', G.ellipsoid(b.SW * 0.55, 0.05 * S, 0.07 * W, 12, 7), top, { pos: [0, b.CS + 0.014 * S, -0.014 * S] });
  if (tank) {
    // a vest: bare upper chest and shoulders, a strap over each
    r.part('chest', G.ellipsoid(c.rx * 0.45, c.ry * 0.36, c.rz * 0.5, 12, 7), skin, { pos: [0, c.y + c.ry * 0.7, c.rz * 0.58] });
    r.part('chest', G.ellipsoid(c.rx * 0.4, c.ry * 0.3, c.rz * 0.4, 10, 6), skin, { pos: [0, c.y + c.ry * 0.82, -c.rz * 0.5] });
  }
}

function limbs(b: Body) {
  const { r, spec, S, W } = b;
  const o = spec.outfit;
  const skin = spec.skin;
  const bare = o === 'tank';
  const sleeve = spec.top;
  const gloves = spec.extras?.includes('gloves');
  const uniform = o.startsWith('uniform') && o !== 'uniformSkirt';
  const hw = S0 * (0.75 + 0.25 * (spec.bulk ?? 1)) * (0.8 + 0.2 * (spec.height ?? 1));
  const [a0, a1, a2, a3] = b.arm;
  for (const s of ['L', 'R'] as const) {
    const sx = s === 'L' ? 1 : -1;
    // shoulder (deltoid) and arm
    r.part('armUp' + s, G.ellipsoid(a0 * 1.08, a0 * 1.2, a0 * 1.1, 10, 8), bare ? skin : sleeve, { pos: [0, -0.02 * S, 0] });
    r.part('armUp' + s, G.limb(a0, a1, b.AU * 0.98), bare ? skin : sleeve);
    r.part('armLow' + s, G.limb(a2, a3, b.AL * 0.94), bare ? skin : sleeve);
    if ((spec.bulk ?? 1) > 1.15) {
      // biceps and forearm muscle
      r.part('armUp' + s, G.ellipsoid(a0 * 1.12, b.AU * 0.3, a0 * 1.18, 10, 7), bare ? skin : sleeve, { pos: [0, -b.AU * 0.45, a0 * 0.18] });
      r.part('armLow' + s, G.ellipsoid(a2 * 1.12, b.AL * 0.26, a2 * 1.1, 10, 7), bare ? skin : sleeve, { pos: [0, -b.AL * 0.25, 0] });
    }
    if (!bare) {
      // the cuff, a shade darker
      r.part('armLow' + s, G.cyl(a3 + 0.009 * W, a3 + 0.012 * W, 0.045 * S, 10, false), darken(sleeve, 0.82), { pos: [0, -b.AL * 0.86, 0] });
    }
    // hand: a loose fist and a thumb
    const hc = gloves ? 0x1c1c22 : skin;
    r.part('hand' + s, G.ellipsoid(0.03 * hw, 0.045 * hw, 0.027 * hw, 10, 8), hc, { pos: [0, -0.046 * hw, 0.004 * hw] });
    r.part('hand' + s, G.ellipsoid(0.011 * hw, 0.024 * hw, 0.011 * hw, 6, 5), hc, { pos: [sx * -0.022 * hw, -0.032 * hw, 0.02 * hw], rot: [0, 0, sx * 0.5] });
    // Sukuna's black bands around each wrist
    if (spec.extras?.includes('wristMarks')) for (let i = 0; i < 2; i++) r.part('hand' + s, G.cyl(0.03 * hw, 0.03 * hw, 0.008 * hw, 10, false), 0x141014, { pos: [0, 0.012 * hw - i * 0.016 * hw, 0] });
  }
  const [l0, l1, l2, l3] = b.leg;
  const skirt = o === 'uniformSkirt';
  const legCol = skirt ? 0x1a1a1f : spec.bottom; // dark tights under a skirt
  for (const s of ['L', 'R'] as const) {
    r.part('legUp' + s, G.limb(l0, l1, b.LU), legCol);
    // uniform trousers are cut wide at the ankle
    r.part('legLow' + s, G.limb(l2, uniform ? l3 * 1.3 : l3, b.LL - 0.012 * S), legCol);
    // shoe: the upper, the toe and a darker sole
    const sh = spec.shoes;
    r.part('foot' + s, G.ellipsoid(0.044 * S0, 0.04 * S0, 0.07 * S0, 10, 7), sh, { pos: [0, -0.032 * S, 0.035 * S] });
    r.part('foot' + s, G.ellipsoid(0.043 * S0, 0.031 * S0, 0.072 * S0, 10, 6), sh, { pos: [0, -0.044 * S, 0.105 * S] });
    r.part('foot' + s, G.box(0.088 * S0, 0.02 * S, 0.255 * S0), darken(sh, 0.5), { pos: [0, -0.062 * S, 0.05 * S] });
  }
}
