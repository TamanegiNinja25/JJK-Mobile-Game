// Procedural animation for humanoid models: walking, idling, attacks, casts and reactions.
import type { Humanoid } from './humanoid';
import { resetPose } from '../rig';
import { TAU, clamp, lerp } from '../../core/util';

// ------------------------------------------------------------------------
// Procedural animation
// ------------------------------------------------------------------------

export type ActionName =
  | 'punch1' | 'punch2' | 'punch3' | 'kick' | 'spinKick' | 'uppercut' | 'slam' | 'dash'
  | 'slash1' | 'slash2' | 'slash3' | 'thrust' | 'spin'
  | 'throw' | 'cast' | 'castUp' | 'summon' | 'hammer' | 'clap' | 'hit' | 'die' | 'victory'
  | 'channel' | 'domain' | 'pointUp' | 'wave' | 'bow' | 'sit';

/** Fractions of an action's duration: the strike starts moving at `strike` and connects at `impact`. */
export const ACTION_TIMING = { strike: 0.3, impact: 0.48 };

export class HumanoidAnimator {
  m: Humanoid;
  walkPhase = 0;
  speed = 0;          // current move speed (units/s)
  action: ActionName | null = null;
  actionT = 0;        // 0..1 progress
  actionDur = 0.3;
  hitT = 0;
  dead = false;
  deadT = 0;
  idleT = Math.random() * 10;
  stance: 'fist' | 'blade' | 'hammer' | 'none' = 'none';
  lean = 0;
  /** 0 = standing pose, 1 = full walk cycle; eased so starting and stopping don't pop */
  moveW = 0;
  /** base pose saved before an action is layered on, so actions ease in and out of it */
  private snap: Float32Array | null = null;
  /** called on every foot plant of the walk cycle */
  onStep: (() => void) | null = null;
  /** set while this character is the one speaking in a conversation: the mouth moves */
  talking = false;
  private blinkT = 2 + Math.random() * 3;
  private mouthT = 0;

  constructor(m: Humanoid) { this.m = m; }

  play(a: ActionName, dur: number) {
    this.action = a;
    this.actionT = 0;
    this.actionDur = Math.max(0.05, dur);
  }

  update(dt: number) {
    const m = this.m;
    resetPose(m);
    const b = m.bones;
    this.idleT += dt;
    const sp = this.speed;
    const moving = sp > 0.3;
    if (moving) {
      // a foot plants each time the leg swing reaches an extreme (phase = π/2 + kπ)
      const before = Math.floor((this.walkPhase - Math.PI / 2) / Math.PI);
      this.walkPhase += dt * (4 + sp * 1.55);
      if (Math.floor((this.walkPhase - Math.PI / 2) / Math.PI) !== before && !this.dead) this.onStep?.();
    }
    const run = clamp(sp / 6, 0, 1);
    const ph = this.walkPhase;

    // ---- locomotion ---- (walk cycle and standing pose cross-fade instead of switching)
    this.moveW = clamp(this.moveW + (moving ? 1 : -1) * dt * 7, 0, 1);
    const ww = this.moveW * this.moveW * (3 - 2 * this.moveW);
    if (ww > 0.001 && !this.dead) {
      const sw = Math.sin(ph);
      const amp = lerp(0.55, 0.95, run) * ww;
      b.legUpL.rotation.x = sw * amp;
      b.legUpR.rotation.x = -sw * amp;
      b.legLowL.rotation.x = (Math.max(0, -Math.cos(ph)) * 1.3) * amp + 0.1 * ww;
      b.legLowR.rotation.x = (Math.max(0, Math.cos(ph)) * 1.3) * amp + 0.1 * ww;
      b.armUpL.rotation.x = -sw * amp * 0.8;
      b.armUpR.rotation.x = sw * amp * 0.8;
      b.armLowL.rotation.x = (-0.4 - run * 0.7) * ww;
      b.armLowR.rotation.x = (-0.4 - run * 0.7) * ww;
      b.hips.position.y += Math.abs(Math.cos(ph)) * 0.05 * (0.5 + run) * ww;
      b.spine.rotation.x = (0.08 + run * 0.18) * ww;
      b.hips.rotation.y = sw * 0.12 * ww;
      b.chest.rotation.y = -sw * 0.18 * ww;
      b.head.rotation.x = (-0.05 - run * 0.1) * ww;
    }
    if (ww < 0.999 && !this.dead) {
      // idle breathing + guard stance, layered on top with the remaining weight
      const iw = 1 - ww;
      const br = Math.sin(this.idleT * 2.2);
      b.chest.rotation.x += br * 0.025 * iw;
      b.hips.position.y -= (0.01 + br * 0.006) * iw;
      b.armUpL.rotation.z += (0.12 + br * 0.02) * iw;
      b.armUpR.rotation.z += (-0.12 - br * 0.02) * iw;
      if (this.stance === 'fist') {
        b.legUpL.rotation.x += -0.25 * iw; b.legLowL.rotation.x += 0.35 * iw;
        b.legUpR.rotation.x += 0.2 * iw; b.legLowR.rotation.x += 0.25 * iw;
        b.armUpL.rotation.x += -0.7 * iw; b.armLowL.rotation.x += -1.6 * iw;
        b.armUpR.rotation.x += -0.4 * iw; b.armLowR.rotation.x += -1.8 * iw;
        b.hips.position.y -= 0.04 * iw;
        b.chest.rotation.y += 0.2 * iw;
      } else if (this.stance === 'blade') {
        b.armUpR.rotation.x += -0.4 * iw; b.armLowR.rotation.x += -0.6 * iw;
        b.legUpL.rotation.x += -0.15 * iw; b.legUpR.rotation.x += 0.15 * iw;
      } else if (this.stance === 'hammer') {
        b.armUpR.rotation.x += -0.15 * iw; b.armLowR.rotation.x += -0.9 * iw;
        b.armUpL.rotation.x += -0.2 * iw; b.armLowL.rotation.x += -0.4 * iw;
      }
      b.head.rotation.y += Math.sin(this.idleT * 0.4) * 0.15 * iw;
    }

    // ---- actions ----
    if (this.action && !this.dead) {
      this.actionT += dt / this.actionDur;
      if (this.actionT >= 1) { this.action = null; this.actionT = 0; }
      else {
        // ease from the current stance into the action and back out, instead of snapping to it
        const el = this.actionT * this.actionDur, left = (1 - this.actionT) * this.actionDur;
        const w = Math.min(1, el / 0.07, left / 0.1);
        if (w >= 1) this.applyAction(this.action, this.actionT);
        else {
          this.savePose();
          this.applyAction(this.action, this.actionT);
          this.mixPose(w);
        }
      }
    }

    // ---- hit flinch ----
    if (this.hitT > 0) {
      this.hitT -= dt;
      const k = Math.max(0, this.hitT / 0.25);
      b.spine.rotation.x -= k * 0.35;
      b.head.rotation.x -= k * 0.3;
      b.armUpL.rotation.z += k * 0.5;
      b.armUpR.rotation.z -= k * 0.5;
    }

    if (this.dead) {
      this.deadT = Math.min(1, this.deadT + dt * 2.2);
      const k = this.deadT;
      b.hips.rotation.x = -k * 1.45;
      b.hips.position.y = lerp(m.rest.hips.pos.y, 0.22, k);
      b.armUpL.rotation.z = k * 1.2; b.armUpR.rotation.z = -k * 1.2;
      b.legUpL.rotation.x = k * 0.3;
      b.head.rotation.x = -k * 0.4;
    }

    // ---- face: a blink every few seconds, and a moving mouth while talking ----
    if (b.eyeL && !this.dead) {
      this.blinkT -= dt;
      if (this.blinkT < 0.12) { const s = Math.max(0.08, Math.abs(this.blinkT - 0.06) / 0.06); b.eyeL.scale.y = s; b.eyeR.scale.y = s; }
      if (this.blinkT <= 0) this.blinkT = 2.2 + Math.random() * 3.5;
      if (this.talking) { this.mouthT += dt * 13; b.mouth.scale.y = 1 + Math.max(0, Math.sin(this.mouthT) + Math.sin(this.mouthT * 0.53) * 0.6) * 1.4; }
    }
  }

  private savePose() {
    const bones = this.m.bones;
    let n = 0;
    for (const k in bones) n++;
    if (!this.snap || this.snap.length !== n * 4) this.snap = new Float32Array(n * 4);
    let i = 0;
    for (const k in bones) {
      const b = bones[k];
      this.snap[i++] = b.rotation.x; this.snap[i++] = b.rotation.y; this.snap[i++] = b.rotation.z; this.snap[i++] = b.position.y;
    }
  }

  /** Blend the freshly applied action pose with the saved base pose: w = 1 keeps the action. */
  private mixPose(w: number) {
    const bones = this.m.bones, sn = this.snap!;
    let i = 0;
    for (const k in bones) {
      const b = bones[k];
      b.rotation.x = sn[i] + (b.rotation.x - sn[i]) * w; i++;
      b.rotation.y = sn[i] + (b.rotation.y - sn[i]) * w; i++;
      b.rotation.z = sn[i] + (b.rotation.z - sn[i]) * w; i++;
      b.position.y = sn[i] + (b.position.y - sn[i]) * w; i++;
    }
  }

  private applyAction(a: ActionName, t: number) {
    const b = this.m.bones;
    // windup (0..0.35) -> strike (0.35..0.6) -> recover
    const wind = clamp(t / 0.35, 0, 1);
    const strike = clamp((t - 0.3) / 0.25, 0, 1);
    const rec = clamp((t - 0.6) / 0.4, 0, 1);
    const pose = (w: number, s: number) => (t < 0.3 ? w * wind : lerp(w, s, strike)) * (1 - rec) + 0;
    switch (a) {
      case 'punch1': case 'punch3': {
        const R = a === 'punch1';
        const up = R ? b.armUpR : b.armUpL, low = R ? b.armLowR : b.armLowL;
        up.rotation.x = pose(-0.2, -1.55);
        low.rotation.x = pose(-1.9, -0.05);
        up.rotation.z = (R ? 1 : -1) * pose(0, 0.15);
        b.chest.rotation.y = (R ? 1 : -1) * pose(-0.5, 0.55);
        b.spine.rotation.x = pose(0, 0.2);
        b.legUpL.rotation.x = -0.3 * (1 - rec); b.legUpR.rotation.x = 0.3 * (1 - rec);
        break;
      }
      case 'punch2': {
        b.armUpL.rotation.x = pose(-0.2, -1.55);
        b.armLowL.rotation.x = pose(-1.9, -0.05);
        b.chest.rotation.y = pose(0.5, -0.55);
        b.spine.rotation.x = pose(0, 0.2);
        break;
      }
      case 'kick': {
        b.legUpR.rotation.x = pose(0.3, -1.6);
        b.legLowR.rotation.x = pose(1.4, 0.05);
        b.spine.rotation.x = pose(0, -0.3);
        b.armUpL.rotation.x = pose(0, -0.6);
        b.armUpR.rotation.z = pose(0, -0.8);
        break;
      }
      case 'spinKick': {
        b.hips.rotation.y = t * TAU;
        b.legUpR.rotation.z = -1.3 * Math.sin(t * Math.PI);
        b.legUpR.rotation.x = -0.4 * Math.sin(t * Math.PI);
        b.armUpL.rotation.z = 1.0 * Math.sin(t * Math.PI);
        b.armUpR.rotation.z = -1.0 * Math.sin(t * Math.PI);
        b.hips.position.y += 0.2 * Math.sin(t * Math.PI);
        break;
      }
      case 'uppercut': {
        b.armUpR.rotation.x = pose(0.4, -2.9);
        b.armLowR.rotation.x = pose(-2.0, -0.4);
        b.legUpL.rotation.x = pose(0.4, -0.2);
        b.legLowL.rotation.x = pose(0.8, 0.1);
        b.hips.position.y += pose(-0.12, 0.15);
        b.spine.rotation.x = pose(0.3, -0.3);
        break;
      }
      case 'slam': {
        b.armUpL.rotation.x = pose(-2.9, -0.9);
        b.armUpR.rotation.x = pose(-2.9, -0.9);
        b.armLowL.rotation.x = pose(-0.4, -0.1);
        b.armLowR.rotation.x = pose(-0.4, -0.1);
        b.hips.position.y += pose(0.25, -0.22);
        b.spine.rotation.x = pose(-0.3, 0.6);
        b.legUpL.rotation.x = pose(-0.4, -0.9); b.legLowL.rotation.x = pose(0.6, 1.2);
        b.legUpR.rotation.x = pose(-0.4, 0.4); b.legLowR.rotation.x = pose(0.6, 0.9);
        break;
      }
      case 'dash': {
        b.spine.rotation.x = 0.5;
        b.armUpR.rotation.x = -1.5; b.armLowR.rotation.x = -0.1;
        b.armUpL.rotation.x = 0.8; b.armLowL.rotation.x = -0.6;
        b.legUpL.rotation.x = -0.9; b.legLowL.rotation.x = 1.0;
        b.legUpR.rotation.x = 0.6; b.legLowR.rotation.x = 0.4;
        break;
      }
      case 'slash1': case 'slash3': {
        const k = a === 'slash1' ? 1 : -1;
        b.armUpR.rotation.x = pose(-2.6, -0.6);
        b.armUpR.rotation.z = pose(-0.6 * k, 0.6 * k);
        b.armLowR.rotation.x = pose(-0.6, -0.2);
        b.chest.rotation.y = pose(0.6 * k, -0.7 * k);
        b.spine.rotation.x = pose(-0.1, 0.25);
        break;
      }
      case 'slash2': {
        b.armUpR.rotation.x = pose(-1.4, -1.4);
        b.armUpR.rotation.z = pose(-1.2, 0.9);
        b.armLowR.rotation.x = pose(-0.3, -0.1);
        b.chest.rotation.y = pose(0.9, -0.9);
        break;
      }
      case 'thrust': {
        b.armUpR.rotation.x = pose(-0.6, -1.6);
        b.armLowR.rotation.x = pose(-1.6, 0);
        b.spine.rotation.x = pose(-0.1, 0.3);
        b.legUpL.rotation.x = pose(0, -0.6); b.legLowL.rotation.x = pose(0, 0.5);
        break;
      }
      case 'spin': {
        b.hips.rotation.y = t * TAU * 1.5;
        b.armUpR.rotation.z = -1.4; b.armUpL.rotation.z = 1.4;
        b.armUpR.rotation.x = -0.2;
        break;
      }
      case 'throw': {
        b.armUpR.rotation.x = pose(-3.0, -1.3);
        b.armLowR.rotation.x = pose(-1.2, -0.1);
        b.chest.rotation.y = pose(0.5, -0.4);
        b.armUpL.rotation.x = pose(-1.0, 0.3);
        b.spine.rotation.x = pose(-0.15, 0.25);
        break;
      }
      case 'hammer': {
        b.armUpR.rotation.x = pose(-3.1, -0.8);
        b.armLowR.rotation.x = pose(-0.9, -0.1);
        b.armUpL.rotation.x = pose(-1.2, -0.7);
        b.armLowL.rotation.x = pose(-1.0, -0.5);
        b.spine.rotation.x = pose(-0.25, 0.45);
        b.legUpL.rotation.x = pose(0, -0.5); b.legLowL.rotation.x = pose(0, 0.5);
        break;
      }
      case 'cast': {
        b.armUpL.rotation.x = pose(-0.8, -1.5);
        b.armUpR.rotation.x = pose(-0.8, -1.5);
        b.armUpL.rotation.z = pose(0, -0.25);
        b.armUpR.rotation.z = pose(0, 0.25);
        b.armLowL.rotation.x = pose(-1.0, -0.1);
        b.armLowR.rotation.x = pose(-1.0, -0.1);
        break;
      }
      case 'castUp': {
        b.armUpR.rotation.x = pose(-1.5, -3.0);
        b.armLowR.rotation.x = pose(-0.6, 0);
        b.armUpL.rotation.z = pose(0.3, 0.5);
        b.head.rotation.x = pose(0, -0.4);
        break;
      }
      case 'summon': {
        // hand-sign: hands together in front of chest
        b.armUpL.rotation.x = -0.9; b.armUpR.rotation.x = -0.9;
        b.armUpL.rotation.z = -0.55; b.armUpR.rotation.z = 0.55;
        b.armLowL.rotation.x = -1.3; b.armLowR.rotation.x = -1.3;
        b.armLowL.rotation.z = -0.3; b.armLowR.rotation.z = 0.3;
        b.head.rotation.x = 0.15;
        b.hips.position.y -= 0.05 * Math.sin(t * Math.PI);
        break;
      }
      case 'clap': {
        const c = Math.sin(t * Math.PI);
        b.armUpL.rotation.x = -1.4; b.armUpR.rotation.x = -1.4;
        b.armUpL.rotation.z = -0.6 * c; b.armUpR.rotation.z = 0.6 * c;
        b.armLowL.rotation.x = -0.3; b.armLowR.rotation.x = -0.3;
        break;
      }
      case 'channel': {
        const w = Math.sin(this.idleT * 18) * 0.05;
        b.armUpL.rotation.x = -0.6 + w; b.armUpR.rotation.x = -0.6 - w;
        b.armUpL.rotation.z = 0.7; b.armUpR.rotation.z = -0.7;
        b.armLowL.rotation.x = -0.8; b.armLowR.rotation.x = -0.8;
        b.hips.position.y -= 0.08;
        b.legUpL.rotation.x = -0.3; b.legLowL.rotation.x = 0.5; b.legUpR.rotation.x = -0.3; b.legLowR.rotation.x = 0.5;
        b.legUpL.rotation.z = 0.25; b.legUpR.rotation.z = -0.25;
        break;
      }
      case 'domain': {
        // Hand sign raised to the face
        const k = clamp(t * 4, 0, 1);
        b.armUpR.rotation.x = -1.7 * k; b.armLowR.rotation.x = -1.4 * k;
        b.armUpR.rotation.z = 0.35 * k;
        b.armUpL.rotation.x = -1.2 * k; b.armLowL.rotation.x = -1.6 * k;
        b.armUpL.rotation.z = -0.4 * k;
        b.head.rotation.x = -0.1 * k;
        break;
      }
      case 'pointUp': {
        b.armUpR.rotation.x = -2.8; b.armLowR.rotation.x = -0.1;
        break;
      }
      case 'wave': {
        b.armUpR.rotation.z = -2.5; b.armLowR.rotation.z = Math.sin(t * TAU * 3) * 0.5;
        break;
      }
      case 'bow': {
        b.spine.rotation.x = Math.sin(t * Math.PI) * 0.8;
        break;
      }
      case 'victory': {
        const k = Math.sin(t * Math.PI);
        b.armUpR.rotation.x = -2.9 * k;
        b.armUpL.rotation.z = 0.4 * k;
        b.hips.position.y += 0.15 * k;
        break;
      }
      case 'hit': {
        const k = Math.sin(t * Math.PI);
        b.spine.rotation.x = -0.4 * k;
        b.head.rotation.x = -0.35 * k;
        break;
      }
      case 'sit': {
        b.legUpL.rotation.x = -1.5; b.legUpR.rotation.x = -1.5;
        b.legLowL.rotation.x = 1.5; b.legLowR.rotation.x = 1.5;
        // the seat is about a thigh's length below standing hips
        b.hips.position.y -= -this.m.rest.legLowL.pos.y * 0.92;
        break;
      }
      case 'die':
        break;
    }
  }
}
