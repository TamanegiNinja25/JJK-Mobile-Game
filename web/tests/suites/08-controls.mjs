export const name = 'controls';
export const about = 'difficulty scaling, a game controller, tablet-sized controls';
export const context = { viewport: { width: 1366, height: 1024 } };

export async function run(t) {
  // a fake controller the game polls like a real one
  await t.eval(() => {
    window.__pad = { connected: true, axes: [0, 0, 0, 0], buttons: Array.from({ length: 17 }, () => ({ pressed: false, value: 0 })) };
    navigator.getGamepads = () => [window.__pad];
  });
  await t.newGame('yuji', 2);
  await t.eval(() => window.game.cheatToggle('god'));

  // tablet: the HUD grows with the screen
  const zoom = await t.eval(() => +getComputedStyle(document.documentElement).getPropertyValue('--hud-zoom'));
  t.check(zoom > 1.2, `auto control size on a 1366x1024 tablet is ${zoom}`);
  const big = await t.eval(() => document.querySelector('.act')?.getBoundingClientRect().width ?? 0);
  await t.eval(() => { window.game.settings.uiScale = 1; window.game.applySettings(); });
  const normal = await t.eval(() => document.querySelector('.act')?.getBoundingClientRect().width ?? 0);
  t.check(big > normal * 1.15, `buttons not larger with auto size (${big} vs ${normal})`);
  await t.eval(() => { window.game.settings.uiScale = 'auto'; window.game.applySettings(); });

  // controller: the stick walks, A attacks, Start opens the menu
  const p0 = await t.eval(() => [window.game.world.player.x, window.game.world.player.z]);
  // software rendering can run at a few frames a second (each frame's step is capped), so hold the stick until
  // the player has covered some ground rather than for a fixed time
  await t.eval(() => { window.__pad.axes[0] = 1; });
  await t.page.waitForFunction((x0) => window.game.world.player.x - x0 > 0.8, p0[0], { timeout: 5000 }).catch(() => {});
  await t.eval(() => { window.__pad.axes[0] = 0; });
  const p1 = await t.eval(() => [window.game.world.player.x, window.game.world.player.z]);
  t.check(p1[0] - p0[0] > 0.8, `left stick did not move the player (${(p1[0] - p0[0]).toFixed(2)})`);
  const atk0 = await t.eval(() => window.game.world.player.attackT);
  await t.eval(() => { window.__pad.buttons[0] = { pressed: true, value: 1 }; });
  await t.wait(120);
  await t.eval(() => { window.__pad.buttons[0] = { pressed: false, value: 0 }; });
  await t.wait(120);
  // (on a slow runner the swing can be over by the time this looks: any change of the timer means it ran)
  const atk1 = await t.eval(() => window.game.world.player.attackT);
  const combo = await t.eval(() => window.game.world.player.comboIdx);
  t.check(atk1 !== atk0 || combo > 0, `A did not attack (${atk0} -> ${atk1}, combo ${combo})`);
  // buttons are held until the game has seen them: a slow runner may draw no frame within a fixed 200 ms
  await t.eval(() => { window.__pad.buttons[9] = { pressed: true, value: 1 }; });
  await t.page.waitForFunction(() => window.game.state === 'menu', null, { timeout: 10000 }).catch(() => {});
  await t.eval(() => { window.__pad.buttons[9] = { pressed: false, value: 0 }; });
  await t.wait(300);
  t.check(await t.eval(() => window.game.state) === 'menu', 'Start did not open the menu');
  await t.eval(() => { window.__pad.buttons[1] = { pressed: true, value: 1 }; });
  await t.page.waitForFunction(() => window.game.state === 'play', null, { timeout: 10000 }).catch(() => {});
  await t.eval(() => { window.__pad.buttons[1] = { pressed: false, value: 0 }; });
  await t.wait(400);
  t.check(await t.eval(() => window.game.state) === 'play', `B did not close the menu (${await t.eval(() => window.game.state)})`);

  // difficulty: the same curse has more health and hits harder on Hard
  const r = await t.eval(() => {
    const g = window.game, w = g.world, out = {};
    for (const d of ['easy', 'normal', 'hard']) {
      g.settings.difficulty = d; g.applySettings();
      const e = w.spawnEnemy('crawler', w.player.x + 30, w.player.z + 30, 10, true);
      out[d] = { hp: e.maxHp, atk: Math.round(e.atk * 100) / 100 };
      e.dispose?.();
    }
    g.settings.difficulty = 'normal'; g.applySettings();
    return out;
  });
  t.check(r.easy.hp < r.normal.hp && r.normal.hp < r.hard.hp, `health by difficulty ${JSON.stringify(r)}`);
  t.check(r.easy.atk < r.normal.atk && r.normal.atk < r.hard.atk, `damage by difficulty ${JSON.stringify(r)}`);
  // accessibility: reduce flashing softens screen flashes; text size enlarges text
  const a11y = await t.eval(() => {
    const g = window.game, fx = g.world.fx;
    g.settings.calm = 'on'; g.applySettings();
    // a stand-in element records the opacities the flash is given
    const seen = [], real = fx.flashEl;
    fx.flashEl = { offsetWidth: 0, style: new Proxy({}, { set(o, k, v) { if (k === 'opacity') seen.push(+v); o[k] = v; return true; } }) };
    fx.flash('#ffffff', 0.85, 0.5);
    fx.flashEl = real;
    const calmOp = Math.max(...seen);
    const calmed = fx.calm;
    g.settings.calm = 'off'; g.settings.textSize = 1.3; g.applySettings();
    const big = document.documentElement.classList.contains('ts') && getComputedStyle(document.documentElement).getPropertyValue('--ts').trim();
    g.settings.textSize = 1; g.applySettings();
    return { calmed, calmOp, big, after: document.documentElement.classList.contains('ts') };
  });
  t.check(a11y.calmed && a11y.calmOp <= 0.2, `reduce flashing: ${JSON.stringify(a11y)}`);
  t.check(a11y.big === '1.3' && !a11y.after, `text size: ${JSON.stringify(a11y)}`);

  // left-handed controls: the joystick area moves right, the attack and skill buttons left, and no button lands
  // on the portrait, bars or quest tracker in the top-left corner
  const hand = await t.eval(() => {
    const g = window.game, W = innerWidth;
    const mid = (sel) => { const r = document.querySelector(sel).getBoundingClientRect(); return (r.left + r.right) / 2; };
    const before = { atk: mid('.act.attack'), joy: mid('.joy-zone') };
    g.settings.hand = 'left'; g.applySettings();
    const after = { atk: mid('.act.attack'), joy: mid('.joy-zone') };
    const tl = [...document.querySelectorAll('.top-left > *')].filter(e => e.offsetParent !== null).map(e => e.getBoundingClientRect());
    const acts = [...document.querySelectorAll('.act')].filter(e => e.offsetParent !== null).map(e => ({ c: e.className, r: e.getBoundingClientRect() }));
    const clash = acts.filter(a => tl.some(b => Math.min(a.r.right, b.right) - Math.max(a.r.left, b.left) > 4 && Math.min(a.r.bottom, b.bottom) - Math.max(a.r.top, b.top) > 4)).map(a => a.c);
    const off = acts.filter(a => a.r.left < -1 || a.r.right > W + 1).map(a => a.c);
    g.settings.hand = 'right'; g.applySettings();
    return { W, before, after, clash, off };
  });
  t.check(hand.before.atk > hand.W / 2 && hand.after.atk < hand.W / 2, `left-handed: attack button ${JSON.stringify(hand)}`);
  t.check(hand.before.joy < hand.W / 2 && hand.after.joy > hand.W / 2, `left-handed: joystick area ${JSON.stringify(hand)}`);
  t.check(!hand.clash.length && !hand.off.length, `left-handed: buttons over the top-left HUD or off screen: ${hand.clash.join(', ')} ${hand.off.join(', ')}`);

  // high-contrast attack warnings: one bright yellow with a dark outline, whatever the attack's own colour
  const warn = await t.eval(() => {
    const g = window.game, fx = g.world.fx, p = g.world.player;
    const look = () => {
      const n0 = fx.root.children.length;
      g.world.telegraph('circle', p.x + 2, p.z, 2, 0.5, 0x8a8a8e);
      const grp = fx.root.children[fx.root.children.length - 1];
      const cols = []; grp?.traverse(o => { if (o.isMesh) cols.push(o.material.color.getHex()); });
      return { added: fx.root.children.length - n0, cols };
    };
    const normal = look();
    g.settings.warnings = 'bold'; g.applySettings();
    const bold = look();
    g.settings.warnings = 'normal'; g.applySettings();
    return { normal, bold, flag: fx.boldWarnings };
  });
  t.check(warn.bold.cols.includes(0xffe11a) && warn.bold.cols.includes(0x000000) && !warn.normal.cols.includes(0xffe11a), `high-contrast warnings: ${JSON.stringify(warn)}`);

  // the error log: an uncaught error is kept on the device with the version, and can be cleared
  const log = await t.eval(async () => {
    const L = window.__dbg.errlog; L.clearErrors();
    // (the same event an uncaught error raises; a real throw would fail the run as a page error)
    window.dispatchEvent(new ErrorEvent('error', { error: new Error('controls-suite test error'), message: 'controls-suite test error' }));
    await new Promise(r => setTimeout(r, 100));
    const rep = L.errorReport(), n = L.errorCount();
    const stored = (localStorage.getItem('cursedChronicles.errors') ?? '').includes('controls-suite test error');
    L.clearErrors();
    return { n, stored, hasMsg: rep.includes('controls-suite test error'), hasVer: /Cursed Chronicles \d+\.\d+\.\d+ error log/.test(rep), after: L.errorCount() };
  });
  t.check(log.n === 1 && log.stored && log.hasMsg && log.hasVer && log.after === 0, `error log: ${JSON.stringify(log)}`);
  t.note(`zoom ${zoom}, hp ${r.easy.hp}/${r.normal.hp}/${r.hard.hp}`);
}
