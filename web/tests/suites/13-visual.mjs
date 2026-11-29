export const name = 'visual';
export const about = 'screenshot comparison: character and curse models drawn the same way as the stored reference pictures';

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

// Head-and-shoulders pictures (the ones the menus and dialogue use) for every sorcerer and a few others, and
// full-length pictures for a mix of builds. The reference pictures live in tests/baselines/visual; a missing one is
// written from this run. After a deliberate change to how models look, run with UPDATE_BASELINES=1 and commit the
// new pictures.
const HEADS = ['yuji', 'megumi', 'nobara', 'gojo', 'maki', 'todo', 'inumaki', 'panda', 'choso', 'hakari', 'yuta', 'toji',
  'sukunaYuji', 'sukunaMegumi', 'heianSukuna', 'moduloYuji', 'nanami', 'yaga', 'mahito', 'jogo', 'hanami', 'dagon', 'mahoraga'];
const FULL = ['yuji', 'gojo', 'maki', 'panda', 'todo', 'heianSukuna', 'jogo', 'mahoraga'];
// a pixel counts as changed when a channel moves by more than this (software rendering on another machine can
// shift edges and gradients slightly), and a picture fails when more than this share of its pixels changed
const PIXEL = 48;
const SHARE = 0.01;

const dir = new URL('../baselines/visual/', import.meta.url);
const failDir = new URL('../', import.meta.url);

export async function run(t) {
  const update = process.env.UPDATE_BASELINES === '1';
  mkdirSync(dir, { recursive: true });
  // models use Math.random as they are built (hair, idle motion), so every picture is drawn with the same seed
  await t.eval(() => {
    window.__seeded = (f) => {
      let a = 0x9e3779b9;
      const R = Math.random;
      Math.random = () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let x = Math.imul(a ^ (a >>> 15), 1 | a); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
      try { return f(); } finally { Math.random = R; }
    };
  });
  // with the seed, the pictures do not depend on when they are drawn: the same model twice gives the same pixels
  const twice = await t.eval(() => [window.__seeded(() => window.game.portraits.fullBody('yuji')), window.__seeded(() => window.game.portraits.fullBody('yuji'))]);
  t.check(twice[0] && twice[0] === twice[1], 'the same model drawn twice gave different pictures');

  const jobs = [...HEADS.map(id => ({ id, kind: 'head' })), ...FULL.map(id => ({ id, kind: 'full' }))];
  let compared = 0, written = 0;
  const worst = [];
  for (const { id, kind } of jobs) {
    const url = await t.eval(([id, kind]) => window.__seeded(() => (kind === 'head' ? window.game.portraits.headShot(id) : window.game.portraits.fullBody(id))), [id, kind]);
    if (!url) { t.fail(`${kind} ${id}: nothing was drawn`); continue; }
    const file = new URL(`${kind}-${id}.png`, dir);
    const png = Buffer.from(url.split(',')[1], 'base64');
    if (update || !existsSync(file)) { writeFileSync(file, png); written++; continue; }
    const base = 'data:image/png;base64,' + readFileSync(file).toString('base64');
    const r = await t.eval(async ([a, b, PIXEL]) => {
      const load = async (u) => { const im = new Image(); im.src = u; await im.decode(); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d'); x.drawImage(im, 0, 0); return { w: im.width, h: im.height, d: x.getImageData(0, 0, im.width, im.height).data }; };
      const A = await load(a), B = await load(b);
      if (A.w !== B.w || A.h !== B.h) return { size: `${A.w}x${A.h} vs ${B.w}x${B.h}` };
      // a difference picture: changed pixels in magenta over a faded copy of the new one
      const c = document.createElement('canvas'); c.width = A.w; c.height = A.h;
      const x = c.getContext('2d'), out = x.createImageData(A.w, A.h);
      let changed = 0;
      for (let i = 0; i < A.d.length; i += 4) {
        const m = Math.max(Math.abs(A.d[i] - B.d[i]), Math.abs(A.d[i + 1] - B.d[i + 1]), Math.abs(A.d[i + 2] - B.d[i + 2]));
        const hit = m > PIXEL;
        if (hit) changed++;
        out.data[i] = hit ? 255 : A.d[i] * 0.35; out.data[i + 1] = hit ? 0 : A.d[i + 1] * 0.35; out.data[i + 2] = hit ? 255 : A.d[i + 2] * 0.35; out.data[i + 3] = 255;
      }
      x.putImageData(out, 0, 0);
      return { share: changed / (A.w * A.h), diff: c.toDataURL() };
    }, [url, base, PIXEL]);
    compared++;
    if (r.size) { t.fail(`${kind} ${id}: picture size changed (${r.size})`); continue; }
    worst.push([r.share, `${kind} ${id}`]);
    if (r.share > SHARE) {
      t.fail(`${kind} ${id}: ${(r.share * 100).toFixed(1)}% of pixels differ from the reference`);
      writeFileSync(new URL(`fail-visual-${kind}-${id}.png`, failDir), png);
      writeFileSync(new URL(`fail-visual-${kind}-${id}-diff.png`, failDir), Buffer.from(r.diff.split(',')[1], 'base64'));
    }
  }
  worst.sort((a, b) => b[0] - a[0]);
  const top = worst[0] ? ` (most changed: ${worst[0][1]} ${(worst[0][0] * 100).toFixed(2)}%)` : '';
  t.note(`${compared} pictures compared${written ? `, ${written} reference pictures written` : ''}${top}`);
}
