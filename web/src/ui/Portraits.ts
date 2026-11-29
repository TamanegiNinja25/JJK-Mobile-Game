// Renders character head-shots from the actual 3D models for dialogue and HUD.
import * as THREE from 'three';
import { Renderer } from '../render/Renderer';
import { buildCharacter } from '../render/models/characters';
import { buildCreature, CreatureKind } from '../render/models/creatures';
import { wrapHumanoid, ModelHandle } from '../render/models/model';
import { withCustomModel, customModels } from '../render/models/imported';
import { occlusion } from '../render/toon';
import { media } from '../core/CustomMedia';

/** Each character's colours: the glow behind their art, and the dark it fades into. */
export const BG: Record<string, [string, string]> = {
  yuji: ['#ff7a9a', '#2a0c18'], megumi: ['#5a6aff', '#0c0c24'], nobara: ['#ff9a4a', '#2a1208'], gojo: ['#7fdcff', '#08182a'],
  nanami: ['#e8d07a', '#201a08'], sukuna: ['#ff2a3a', '#200004'], mahito: ['#7ac0dc', '#0c1a20'], hanami: ['#8aff6a', '#0c200c'],
  jogo: ['#ff7a2a', '#2a0c04'], dagon: ['#ff6a4a', '#04142a'], todo: ['#ffb05a', '#201008'], panda: ['#ffffff', '#1a1a1a'],
  kechizu: ['#c8102a', '#1a0408'], eso: ['#8aaa3a', '#140a04'], choso: ['#c8102a', '#14060a'], yuta: ['#ffb0e0', '#1a0c18'],
  naoya: ['#e8d48a', '#14120a'], mai: ['#6a9a7a', '#0a140e'], hakari: ['#ffd04a', '#1a1404'], higuruma: ['#d8b04a', '#140e04'],
  kashimo: ['#7ae0ff', '#04121a'], ishigori: ['#9adfff', '#08121a'], uro: ['#9ad0ff', '#0a0c1a'], uraume: ['#bfe4ff', '#0a1018'],
  kenjaku: ['#b07aff', '#10061a'],
  sukunaYuji: ['#ff2a3a', '#200004'], sukunaMegumi: ['#c83a7a', '#14040e'], heianSukuna: ['#ff6a2a', '#200800'], moduloYuji: ['#ff8aa0', '#1a0a10'],
  toji: ['#8a6aa0', '#0e0a14'], geto: ['#c8a050', '#140e04'], gojoMemory: ['#7fdcff', '#08182a'], kuchisake: ['#c83a3a', '#140404'],
  kamo: ['#c84a4a', '#140808'], tengen: ['#e8e0c8', '#141210'], naoyaCurse: ['#e8d48a', '#100c06'],
  nitta: ['#9ab4e0', '#0c1018'], fingerBearer: ['#ff6a5a', '#1a0806'],
};

export const CREATURE_IDS = new Set(['hanami', 'jogo', 'dagon', 'mahoraga', 'kechizu', 'eso', 'smallpox', 'rainbowDragon', 'naoyaCurse', 'fingerBearer']);

export class Portraits {
  private cache = new Map<string, string>();
  private rt: THREE.WebGLRenderTarget;
  private scene = new THREE.Scene();
  private cam = new THREE.PerspectiveCamera(24, 1, 0.1, 30);
  constructor(private r: Renderer) {
    this.rt = new THREE.WebGLRenderTarget(192, 192);
    this.rt.texture.colorSpace = THREE.SRGBColorSpace;
    const key = new THREE.DirectionalLight(0xfff4e8, 2.6);
    key.position.set(1.5, 2.5, 3);
    const rim = new THREE.DirectionalLight(0x9ab8ff, 1.6);
    rim.position.set(-2, 1.5, -2);
    this.scene.add(key, rim, new THREE.HemisphereLight(0xffffff, 0x404050, 1.4));
  }

  private modelsSeen = 0;

  get(id: string): string {
    const own = media.images.get(id);
    if (own) return own;
    // a 3D model the player added or removed changes how characters are drawn
    if (this.modelsSeen !== customModels.version) { this.modelsSeen = customModels.version; this.cache.clear(); }
    const hit = this.cache.get(id);
    if (hit) return hit;
    const url = this.draw(id, 192, 192, false);
    if (url) this.cache.set(id, url);
    return url;
  }

  /** A full-length picture of a character, front on (the screenshot tests compare these between versions). */
  fullBody(id: string, w = 160, h = 288): string { return this.draw(id, w, h, true); }
  /** The head-and-shoulders picture drawn afresh, skipping the cache and the player's own pictures. */
  headShot(id: string): string { return this.draw(id, 192, 192, false); }

  private draw(id: string, W: number, H: number, full: boolean): string {
    let model: ModelHandle;
    try {
      model = withCustomModel(id, CREATURE_IDS.has(id) ? buildCreature(id as CreatureKind) : wrapHumanoid(buildCharacter(id === 'civilian' ? 'civilianA' : id === 'student' ? 'student' : id)));
    } catch {
      return '';
    }
    model.update(0.016);
    this.scene.add(model.root);
    model.root.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(model.root);
    const h = box.max.y;
    this.cam.aspect = W / H;
    this.cam.updateProjectionMatrix();
    const hb = !CREATURE_IDS.has(id) && id !== 'panda' ? model.rig.bones?.head : undefined;
    if (full) {
      // the whole model, framed to its height, from slightly above
      const size = box.getSize(new THREE.Vector3());
      const cy = (box.min.y + box.max.y) / 2;
      const d = (Math.max(size.y, size.x * H / W) * 0.58) / Math.tan(THREE.MathUtils.degToRad(this.cam.fov / 2));
      this.cam.position.set(0.12 * d, cy + size.y * 0.08, d);
      this.cam.lookAt(0, cy, 0);
    } else if (hb) {
      // a head-and-shoulders shot from where the head actually is (people have realistic proportions)
      const hy = hb.getWorldPosition(new THREE.Vector3()).y;
      const fk = (model.rig as { faceK?: number }).faceK;
      const head = fk ? fk * 0.215 * 2.5 : Math.max(0.12, h - hy);
      const cy = hy + head * 0.4, d = (head * 1.55 / 2) / Math.tan(THREE.MathUtils.degToRad(this.cam.fov / 2));
      this.cam.position.set(0.14 * d, cy + head * 0.06, d);
      this.cam.lookAt(0, cy, 0);
    } else {
      const headY = id === 'dagon' ? h * 0.8 : id === 'panda' ? h * 0.82 : id === 'kechizu' ? h * 0.66 : h * 0.87;
      const dist = id === 'dagon' ? 4.5 : id === 'panda' ? 2.6 : id === 'kechizu' ? 2.9 : 1.9 * (h / 1.75);
      this.cam.position.set(0.25 * dist / 2, headY + 0.05, dist);
      this.cam.lookAt(0, headY - 0.02, 0);
    }
    const rt = W === 192 && H === 192 ? this.rt : new THREE.WebGLRenderTarget(W, H);
    rt.texture.colorSpace = THREE.SRGBColorSpace;
    const gl = this.r.gl;
    const prevTarget = gl.getRenderTarget();
    const prevClear = gl.getClearColor(new THREE.Color());
    const prevAlpha = gl.getClearAlpha();
    const occ = occlusion.uOccOn.value;
    occlusion.uOccOn.value = 0;
    gl.setRenderTarget(rt);
    gl.setClearColor(0x000000, 0);
    gl.clear();
    gl.render(this.scene, this.cam);
    occlusion.uOccOn.value = occ;
    const px = new Uint8Array(W * H * 4);
    gl.readRenderTargetPixels(rt, 0, 0, W, H, px);
    gl.setRenderTarget(prevTarget);
    gl.setClearColor(prevClear, prevAlpha);
    if (rt !== this.rt) rt.dispose();
    this.scene.remove(model.root);
    model.root.traverse(o => { const m = o as THREE.Mesh; if (m.isMesh && !m.userData.shared) m.geometry.dispose(); });

    const c = document.createElement('canvas');
    c.width = W; c.height = H;
    const x = c.getContext('2d')!;
    const [a, b] = BG[id] ?? ['#9a7aff', '#100c1c'];
    const g = x.createRadialGradient(W / 2, H * 80 / 192, 10, W / 2, H / 2, Math.max(W, H) * 130 / 192);
    g.addColorStop(0, a); g.addColorStop(0.55, b); g.addColorStop(1, '#000');
    x.fillStyle = g;
    x.fillRect(0, 0, W, H);
    const img = x.createImageData(W, H);
    for (let row = 0; row < H; row++) img.data.set(px.subarray((H - 1 - row) * W * 4, (H - row) * W * 4), row * W * 4);
    const tmp = document.createElement('canvas');
    tmp.width = W; tmp.height = H;
    tmp.getContext('2d')!.putImageData(img, 0, 0);
    x.drawImage(tmp, 0, 0);
    return c.toDataURL();
  }
}
