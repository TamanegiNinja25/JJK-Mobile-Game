export const name = 'devices';
export const about = 'real phone and tablet screens with touch: HUD layout, joystick, buttons, Back, vibration, portrait, a slowed CPU';

import { devices } from 'playwright';

// screen sizes, pixel ratios, user agents and touch of real devices (the iPhone and iPad ones run Chromium with
// Safari's size and agent: the layout and touch handling are what is checked, not WebKit itself)
const DEVICES = (process.env.DEVICES || 'iPhone SE landscape,iPhone 15 Pro Max landscape,iPad Pro 11 landscape,Pixel 7 landscape,Galaxy S9+ landscape').split(',');
// the low-end case: a phone CPU about four times slower than this machine's
const SLOW = new Set(['Galaxy S9+ landscape', 'iPhone SE landscape']);

export async function run(t) {
  const browser = t.ctx.browser();
  const results = [];
  for (const dev of DEVICES) {
    const spec = devices[dev];
    if (!spec) { t.fail(`unknown device ${dev}`); continue; }
    // CI's software GPU sometimes stops producing frames: animation and touch delivery both stop while scripts still
    // run. A device whose checks fail with frames stopped is tried once more in a fresh tab, and the report says so.
    for (let attempt = 1; ; attempt++) {
      const fails = [];
      const T = { check: (ok, m) => { if (!ok) fails.push(m); }, fail: (m) => fails.push(m) };
      let line = '', inputStalled = false;
      const ctx = await browser.newContext({ ...spec });
      // record vibration requests (a desktop browser has no vibrator)
      await ctx.addInitScript(() => { window.__buzz = []; navigator.vibrate = (p) => { window.__buzz.push(p); return true; }; });
      // Low graphics: CI draws in software, and at a sharp screen's pixel ratio with shadows a frame of the opening
      // can take seconds (quality only drops by itself in free play). Layout, touch and the game's own update time
      // are what this suite checks, not drawing.
      await ctx.addInitScript(() => { const k = 'cursedChronicles.settings'; let s = {}; try { s = JSON.parse(localStorage.getItem(k) ?? '{}'); } catch { /* fresh */ } s.quality = 'low'; s.autoQ = false; localStorage.setItem(k, JSON.stringify(s)); });
      // a CI runner draws in software and can be several times slower than a desktop: generous limits
      ctx.setDefaultTimeout(120000); ctx.setDefaultNavigationTimeout(120000);
      const page = await ctx.newPage();
      const errs = [];
      page.on('pageerror', e => errs.push(e.message));
      const tag = dev.replace(' landscape', '');
      try {
        await page.goto(t.url);
        await page.waitForFunction(() => window.game && document.getElementById('boot') === null, null, { timeout: 180000 });
        const { width: W, height: H } = spec.viewport;
        // the title screen opens with a tap, and a new game starts with taps
        await page.evaluate(() => { for (const k of ['cursedChronicles.save.2', 'cursedChronicles.save.2.bak']) localStorage.removeItem(k); });
        // taps go straight to Chrome's touch input: Playwright's own tap waits for an acknowledgement that a
        // software-rendered page at a few frames a second can take longer to give than the test allows
        const cdp = await ctx.newCDPSession(page);
        // THROTTLE=6 slows the CPU for the whole run, to reproduce a slow CI runner
        const slowAll = +(process.env.THROTTLE || 1);
        if (slowAll > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate: slowAll });
        const tapAt = async (x, y) => {
          await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y, id: 9 }] });
          await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
        };
        const tap = async (sel) => {
          const loc = page.locator(sel).first();
          await loc.waitFor({ state: 'visible', timeout: 120000 });
          await loc.scrollIntoViewIfNeeded();
          const b = await loc.boundingBox();
          T.check(b && b.y >= 0 && b.y + b.height <= H + 1 && b.x >= 0 && b.x + b.width <= W + 1, `${tag}: ${sel} is outside the screen`);
          await tapAt(b.x + b.width / 2, b.y + b.height / 2);
          await page.waitForTimeout(400);
        };
        await tapAt(W / 2, H / 2);
        await tap('[data-a="new"]'); await tap('[data-s="2"]');
        await tap('[data-c="yuji"]'); await tap('[data-go="1"]');
        await page.waitForFunction(() => window.game.state !== 'title', null, { timeout: 120000 });
        await page.waitForTimeout(2500);
        // taps through dialogue and cutscenes until the game has stayed in play for a moment (an intro can start
        // a little after the opening, so this runs again before each check)
        // A slow runner can take minutes over the opening, so this goes by time, not by a count of taps. A
        // conversation that asks a question gets its first answer tapped.
        const seenLines = new Set();
        let stuckNote = '';
        const settle = async () => {
          let until = Date.now() + 480000;
          let lastLook = Date.now(), sig = '', sigT = Date.now();
          for (let calm = 0; calm < 8 && Date.now() < until;) {
            // no progress for 45 s: does a click sent straight to the page move things on? If so the game is
            // fine and the browser's touch input has stopped (seen only on CI); that counts like stopped frames
            const now = await page.evaluate(() => { const g = window.game, d = g.dialogue; return `${g.state} ${d.idx} ${d.typing} ${g.director?.busy}`; });
            if (now !== sig) { sig = now; sigT = Date.now(); }
            else if (Date.now() - sigT > 45000) {
              const moved = await page.evaluate(() => { const g = window.game, d = g.dialogue, b = `${g.state} ${d.idx} ${d.typing}`; (document.querySelector('.vn:not(.hidden)') ?? document.querySelector('.cine:not(.hidden)'))?.dispatchEvent(new MouseEvent('click', { bubbles: true })); return `${g.state} ${d.idx} ${d.typing}` !== b; });
              const more = moved ? '' : await page.evaluate(() => {
                const g = window.game, d = g.dialogue, b = `${g.state} ${d.idx} ${d.typing}`;
                let thrown = '';
                try { d.advance(); } catch (e) { thrown = ` (advance threw: ${e?.message})`; }
                const vis = document.querySelector('.vn'), own = d.root;
                const b2 = `${g.state} ${d.idx} ${d.typing}`;
                own?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
                const ownClick = `${g.state} ${d.idx} ${d.typing}` !== b2 ? 'did' : 'did not';
                return `; calling advance() directly ${`${g.state} ${d.idx} ${d.typing}` !== b ? 'did' : 'did not'} move it on${thrown}; a click on the game's own layer ${ownClick}; the layer on screen ${vis === own ? 'is' : 'is NOT'} the game's (game's attached ${own?.isConnected}, classes "${own?.className}", on screen "${vis?.className}"); ${document.querySelectorAll('.vn').length} conversation layers, ${document.querySelectorAll('canvas').length} canvases`;
              });
              stuckNote = moved ? 'touches stopped arriving, though a click sent straight to the page still worked' : 'nothing moved on, not even a click sent straight to the page' + more;
              if (moved) { inputStalled = true; break; }
              sigT = Date.now();
            }
            // every half minute: are frames still being drawn? A fresh browser can stop drawing for minutes while
            // it compiles the effect shaders of the first map; that time doesn't count against the budget
            if (Date.now() - lastLook > 30000) {
              const t0 = Date.now();
              await page.waitForFunction(() => new Promise(r => requestAnimationFrame(() => r(true))), null, { timeout: 240000 }).catch(() => {});
              lastLook = Date.now();
              until += lastLook - t0 > 9000 ? lastLook - t0 : 0;
            }
            const st = await page.evaluate(() => window.game.state);
            if (st === 'dialogue') seenLines.add(await page.evaluate(() => { const d = window.game.dialogue; return `${d.idx}/${d.lines.length} ${(d.lines[d.idx]?.text ?? '').slice(0, 30)}`; }));
            if (st === 'play') { calm++; await page.waitForTimeout(250); continue; }
            calm = 0;
            const choice = await page.evaluate(() => { const c = [...document.querySelectorAll('.vn-choice')].find(e => e.offsetParent !== null); if (!c) return null; const r = c.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
            if (choice) await tapAt(choice[0], choice[1]); else await tapAt(W / 2, H * 0.4);
            await page.waitForTimeout(150);
          }
        };
        const under = (x, y) => page.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y); if (!e) return 'nothing'; const path = []; for (let n = e; n && n !== document.body && path.length < 4; n = n.parentElement) path.push(n.tagName.toLowerCase() + (n.className && typeof n.className === 'string' ? '.' + n.className.trim().split(/\s+/).join('.') : '')); return path.join(' < '); }, [x, y]);
        const where = async () => (await page.evaluate(() => { const g = window.game, vis = (s) => !!document.querySelector(s) && !document.querySelector(s).classList.contains('hidden') && document.querySelector(s).offsetParent !== null; const d = g.dialogue; return `state ${g.state}, cutscene ${g.director?.busy}, dialogue ${d?.active} at line ${d?.idx}/${d?.lines?.length} "${(d?.lines?.[d.idx]?.text ?? '').slice(0, 40)}" typing ${d?.typing}, choices ${document.querySelectorAll('.vn-choice').length}, fade ${vis('.fade')}`; })) + `, ${seenLines.size} different lines seen${stuckNote ? ', ' + stuckNote : ''}` + await page.evaluate(() => { const L = window.__dbg?.errlog, gl = window.game.r?.gl?.getContext?.(); const errs = L ? L.errorReport().split('\n').slice(5).filter(Boolean).slice(-3).join(' / ').slice(0, 400) : ''; return `, webgl ${gl?.isContextLost?.() ? 'LOST' : 'ok'}, ${L?.errorCount() ?? 0} logged errors${errs ? ': ' + errs : ''}`; });
        await settle();
        T.check(await page.evaluate(() => window.game.state) === 'play', `${tag}: taps did not get through the opening (${await where()}; under the tap: ${await under(W / 2, H * 0.4)})`);
        await page.evaluate(() => window.game.cheatToggle('god'));

        // the HUD fits the screen and no two buttons overlap
        let hudZoom = '';
        for (const hand of ['right', 'left']) {
        await page.evaluate((h) => { const g = window.game; g.settings.hand = h; g.applySettings(); }, hand);
        await page.waitForTimeout(200);
        const lay = await page.evaluate(([W, H]) => {
          const rect = (e) => e.getBoundingClientRect();
          const btns = [...document.querySelectorAll('.act, .hud-portrait')].filter(e => e.offsetParent !== null).map(e => ({ c: e.className, r: rect(e) }));
          const off = btns.filter(b => b.r.left < -1 || b.r.top < -1 || b.r.right > W + 1 || b.r.bottom > H + 1).map(b => b.c);
          const over = [];
          const acts = btns.filter(b => b.c.startsWith('act'));
          for (let i = 0; i < acts.length; i++) for (let j = i + 1; j < acts.length; j++) {
            const a = acts[i].r, b = acts[j].r;
            const ix = Math.min(a.right, b.right) - Math.max(a.left, b.left), iy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
            if (ix > 6 && iy > 6) over.push(`${acts[i].c} / ${acts[j].c}`);
          }
          const small = acts.filter(b => Math.min(b.r.width, b.r.height) < 36).map(b => b.c);
          // nothing in the top corners (portrait, bars, quest tracker, menu buttons, minimap, gold) under a button
          const corner = [...document.querySelectorAll('.top-left > *, .top-right > .hud-row, .top-right > *, .mm-row > *')].filter(e => e.offsetParent !== null && e.className !== 'mm-row').map(e => ({ c: e.className, r: rect(e) }));
          // buttons and the minimap are round: two circles, or a circle and a box, are compared by their real shapes
          const round = (c) => /\b(act|minimap)\b/.test(c);
          const hit = (a, b) => {
            const ca = { x: (a.r.left + a.r.right) / 2, y: (a.r.top + a.r.bottom) / 2, r: a.r.width / 2 };
            if (round(b.c)) { const cb = { x: (b.r.left + b.r.right) / 2, y: (b.r.top + b.r.bottom) / 2, r: b.r.width / 2 }; return Math.hypot(ca.x - cb.x, ca.y - cb.y) < ca.r + cb.r - 2; }
            const nx = Math.max(b.r.left, Math.min(ca.x, b.r.right)), ny = Math.max(b.r.top, Math.min(ca.y, b.r.bottom));
            return Math.hypot(ca.x - nx, ca.y - ny) < ca.r - 2;
          };
          const covered = [];
          for (const a of acts) for (const b of corner) if (hit(a, b)) covered.push(`${a.c} over ${b.c}`);
          return { n: acts.length, off, over, small, covered, zoom: getComputedStyle(document.documentElement).getPropertyValue('--hud-zoom').trim() };
        }, [W, H]);
        T.check(lay.n >= 8, `${tag}${hand === 'left' ? ' (left-handed)' : ''}: only ${lay.n} action buttons visible`);
        T.check(!lay.off.length, `${tag}${hand === 'left' ? ' (left-handed)' : ''}: off screen: ${lay.off.join(', ')}`);
        T.check(!lay.over.length, `${tag}${hand === 'left' ? ' (left-handed)' : ''}: buttons overlap: ${lay.over.join('; ')}`);
        T.check(!lay.small.length, `${tag}${hand === 'left' ? ' (left-handed)' : ''}: buttons under 36 px: ${lay.small.join(', ')}`);
        T.check(!lay.covered.length, `${tag}${hand === 'left' ? ' (left-handed)' : ''}: ${lay.covered.join('; ')}`);
        if (hand === 'right') hudZoom = lay.zoom;
        }
        await page.evaluate(() => { const g = window.game; g.settings.hand = 'right'; g.applySettings(); });

        // the touch joystick walks the player (a finger dragged on the left half). If a scene starts during the
        // drag, see walk below.
        const pos = () => page.evaluate(() => [window.game.world.player.x, window.game.world.player.z]);
        const touch = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts });
        // A conversation or scene can begin at the moment the finger lands (the HUD stops taking touches then, so the
        // joystick never gets that finger): the drag is lifted, the interruption tapped through, and the drag made
        // again, as a player would. Up to three tries.
        const walk = async (fx, fy, label) => {
          let moved = 0, why = '', p0 = [0, 0], p1 = [0, 0];
          for (let attempt = 0; attempt < 3 && moved <= 0.6; attempt++) {
            await settle();
            p0 = await pos();
            const below = await under(fx, fy);
            // a log of the touch events the page gets during the drag, and of the joystick's finger
            await page.evaluate(() => {
              window.__tlog = [];
              if (!window.__tlogOn) {
                window.__tlogOn = true;
                for (const ty of ['touchstart', 'touchmove', 'touchend', 'touchcancel']) window.addEventListener(ty, (e) => { if (window.__tlog && window.__tlog.length < 40) { const t = e.changedTouches[0]; window.__tlog.push(`${ty.slice(5)} id${t?.identifier} @${Math.round(t?.clientX)},${Math.round(t?.clientY)} on ${e.target?.className || e.target?.tagName} finger ${window.game.input.joyId}`); } }, true);
              }
              const z = document.querySelector('.joy-zone').getBoundingClientRect(), h = getComputedStyle(document.querySelector('.hud'));
              window.__tlog.push(`zone ${Math.round(z.left)},${Math.round(z.top)} ${Math.round(z.width)}x${Math.round(z.height)}, hud display ${h.display} zoom ${h.zoom}`);
            });
            await touch('touchStart', [{ x: fx, y: fy, id: 1 }]);
            for (let i = 1; i <= 6; i++) { await touch('touchMove', [{ x: fx + i * 12, y: fy, id: 1 }]); await page.waitForTimeout(40); }
            let interrupted = false;
            for (let i = 0; i < 100 && moved <= 0.6; i++) {
              if (await page.evaluate(() => window.game.state) !== 'play') { interrupted = true; break; }
              await page.waitForTimeout(250);
              const p = await pos();
              moved = Math.hypot(p[0] - p0[0], p[1] - p0[1]);
            }
            why = await page.evaluate(() => { const g = window.game, i = g.input; return `state ${g.state}, finger ${i.joyId}, stick ${i.joyActive}, input ${i.enabled}, page classes "${document.body.className}", scene ${g.director?.inScene}, cutscene ${g.director?.busy}, joystick area ${getComputedStyle(document.querySelector('.joy-zone')).pointerEvents}`; }) + `, under the finger: ${below}; try ${attempt + 1}${interrupted ? ' (interrupted)' : ''}; events: ${await page.evaluate(() => (window.__tlog ?? []).join(' | '))}`;
            await touch('touchEnd', []);
            p1 = await pos();
            if (!interrupted) break;
          }
          T.check(moved > 0.6 && p1[0] > p0[0], `${tag}: ${label} moved the player ${moved.toFixed(2)} m (${why})`);
        };
        await walk(W * 0.22, H * 0.65, 'joystick');
        // a finger held through a pause (a scene, a map change) keeps steering once play is back
        await settle();
        {
          const fx = W * 0.22, fy = H * 0.65;
          const p0 = await pos();
          await touch('touchStart', [{ x: fx, y: fy, id: 1 }]);
          await page.evaluate(() => { window.game.setState('menu'); window.game.setState('play'); });
          for (let i = 1; i <= 6; i++) { await touch('touchMove', [{ x: fx + i * 12, y: fy, id: 1 }]); await page.waitForTimeout(40); }
          await page.waitForFunction((p0) => Math.hypot(window.game.world.player.x - p0[0], window.game.world.player.z - p0[1]) > 0.6 || window.game.state !== 'play', p0, { timeout: 25000 }).catch(() => {});
          const st = await page.evaluate(() => window.game.state);
          await touch('touchEnd', []);
          const p1 = await pos();
          // (a scene that began on its own stops the walk; that is not what this checks)
          if (st === 'play') T.check(Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) > 0.6, `${tag}: the joystick let go of a finger held through a pause`);
        }

        // tapping the attack button swings
        await settle();
        const box = await page.locator('.act.attack').boundingBox();
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: box.x + box.width / 2, y: box.y + box.height / 2, id: 2 }] });
        await page.waitForFunction(() => window.game.world.player.attackT > 0, null, { timeout: 15000 }).catch(() => {});
        const swung = await page.evaluate(() => window.game.world.player.attackT > 0 || window.game.world.player.comboIdx > 0);
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
        T.check(swung, `${tag}: tapping 攻 did not attack`);

        // getting hit asks the phone to vibrate
        await settle();
        // (god mode is off for the hit: it cancels damage before the phone is asked to buzz)
        await page.evaluate(() => { const g = window.game, w = g.world; g.cheatToggle('god'); w.player.invulnT = 0; const e = w.spawnEnemy('crawler', w.player.x + 3, w.player.z, 5, true); w.applyDamageRaw(e, w.player, Math.ceil(g.ps.stats.maxHp * 0.1), { kind: 'melee' }); g.cheatToggle('god'); });
        await page.waitForTimeout(300);
        T.check(await page.evaluate(() => window.__buzz.length > 0), `${tag}: no vibration when hit`);

        // Android's Back (the app sends Escape): opens the System menu, and again closes it
        await settle();
        await page.keyboard.press('Escape'); await page.waitForTimeout(400);
        const opened = await page.evaluate(() => window.game.state);
        await page.keyboard.press('Escape'); await page.waitForTimeout(400);
        const closed = await page.evaluate(() => window.game.state);
        T.check(opened === 'menu' && closed === 'play', `${tag}: Back went ${opened} then ${closed}`);

        // frame cost: the game's own update time per frame, on a slowed CPU for the low-end phones
        await settle();
        if (SLOW.has(dev)) await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
        await page.evaluate(() => { window.__perf = []; });
        await page.waitForTimeout(4000);
        const perf = await page.evaluate(() => { const p = window.__perf; window.__perf = undefined; return p; });
        if (SLOW.has(dev)) await cdp.send('Emulation.setCPUThrottlingRate', { rate: slowAll });
        // the median frame: one hitch (a model built, a texture uploaded) doesn't speak for the game's pace
        const sorted = perf.map(f => f[0]).sort((a, b) => a - b);
        const upd = sorted.length ? sorted[Math.floor(sorted.length / 2)] : 0;
        // only the game's logic is judged: drawing here is done by a software GPU, far slower than any phone's
        T.check(perf.length > 0 && upd < 40, `${tag}: game update ${upd.toFixed(1)} ms per frame`);
        line = (`${tag} ${W}x${H}${SLOW.has(dev) ? ' (CPU ÷4)' : ''}: zoom ${hudZoom || 1}, update ${upd.toFixed(1)} ms`);
      } catch (e) {
        T.fail(`${tag}: ${(e?.message ?? e).split('\n').slice(0, 3).join(' / ')}`);
        await page.screenshot({ path: new URL(`../fail-dev-${tag.replace(/\W+/g, '_')}.png`, import.meta.url).pathname }).catch(() => {});
      }
      for (const e of errs) T.fail(`${tag}: page error: ${e.split('\n')[0]}`);
      const stalled = !fails.length ? false : inputStalled ? true : await page.evaluate(() => new Promise(r => { let ok = false; requestAnimationFrame(() => { ok = true; r(false); }); setTimeout(() => { if (!ok) r(true); }, 8000); })).catch(() => true);
      await ctx.close();
      if (fails.length && stalled && attempt < 2) { console.log(`    ${tag}: the browser stopped ${inputStalled ? 'delivering touches' : 'drawing frames'}; trying this device again in a fresh tab`); continue; }
      for (const m of fails) t.fail(stalled ? `${m} [the browser had stopped ${inputStalled ? 'delivering touches' : 'drawing frames'}]` : m);
      if (line) results.push(line);
      break;
    }
  }

  // held upright, a phone asks to be turned sideways
  const ctx = await browser.newContext({ ...devices['iPhone 15'] });
  ctx.setDefaultTimeout(120000); ctx.setDefaultNavigationTimeout(120000);
  const page = await ctx.newPage();
  await page.goto(t.url);
  await page.waitForFunction(() => window.game && document.getElementById('boot') === null, null, { timeout: 180000 });
  const rot = await page.evaluate(() => { const r = document.getElementById('rotate'); return !!r && getComputedStyle(r).display !== 'none'; });
  t.check(rot, 'iPhone 15 upright: no "turn your phone" screen');
  await ctx.close();
  for (const r of results) console.log('    ' + r);
  t.note(`${results.length} devices`);
}
