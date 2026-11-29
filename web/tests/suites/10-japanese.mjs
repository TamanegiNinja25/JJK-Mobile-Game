import { readFileSync, readdirSync } from 'node:fs';

export const name = 'japanese';
export const about = 'the Japanese option: title, menus, HUD and dialogue are translated, with nothing breaking';

export async function run(t) {
  // pick Japanese the way the settings would, then start fresh
  await t.eval(() => {
    const k = 'cursedChronicles.settings';
    const s = JSON.parse(localStorage.getItem(k) ?? '{}');
    s.lang = 'ja';
    localStorage.setItem(k, JSON.stringify(s));
  });
  await t.reload();
  await t.eval(() => window.__dbg.i18n.setCollecting(true));
  await t.wait(1500);
  const lang = await t.eval(() => window.__dbg.i18n.currentLang());
  t.check(lang === 'ja', `language is ${lang}`);
  const dictSize = await t.eval(async () => Object.keys(await (await fetch('lang/ja.json')).json()).length);
  t.check(dictSize > 2000, `dictionary has only ${dictSize} strings`);

  // the title menu and its settings
  await t.page.mouse.click(640, 360);
  await t.page.waitForSelector('[data-a="new"]');
  await t.page.click('[data-a="settings"]');
  await t.wait(600);
  await t.page.keyboard.press('Escape');
  await t.reload();
  await t.eval(() => window.__dbg.i18n.setCollecting(true));
  await t.unlockAll();
  await t.page.mouse.click(640, 360);
  await t.page.waitForSelector('[data-a="new"]');
  const newLabel = await t.eval(() => document.querySelector('[data-a="new"]').textContent);
  t.check(/[぀-ヿ一-龯]/.test(newLabel), `New Game button not translated: "${newLabel}"`);

  // a game: dialogue gets typed out in Japanese
  await t.eval(() => { localStorage.removeItem('cursedChronicles.save.2'); localStorage.removeItem('cursedChronicles.save.2.bak'); });
  await t.page.click('[data-a="new"]');
  await t.page.click('[data-s="2"]');
  await t.page.waitForSelector('[data-c="yuji"]');
  await t.page.click('[data-c="yuji"]');
  await t.page.click('[data-go="1"]');
  await t.page.waitForFunction(() => window.game.state !== 'title', null, { timeout: 30000 });
  let sawJaLine = false;
  for (let i = 0; i < 60 && !sawJaLine; i++) {
    const txt = await t.eval(() => document.querySelector('.vn-text')?.textContent ?? '');
    if (/[぀-ヿ一-龯]{4,}/.test(txt)) sawJaLine = true;
    await t.wait(250);
  }
  t.check(sawJaLine, 'no Japanese dialogue appeared');
  await t.skip();
  t.check(await t.eval(() => window.game.state) === 'play', 'not in play after the opening');

  // every menu tab, opened once, then measure how much of the page is still English
  for (const tab of ['status', 'bag', 'skills', 'quests', 'map', 'cheats', 'system', 'records']) {
    await t.eval((tb) => { window.game.ui.menus.show(tb); }, tab);
    await t.wait(400);
  }
  for (const v of ['boss', 'beasts']) {
    await t.eval((vv) => document.querySelector(`[data-act="recview"][data-v="${vv}"]`)?.click(), v);
    await t.wait(300);
  }
  await t.eval(() => document.querySelector('[data-act="qview"][data-v="reruns"]')?.click());
  await t.page.keyboard.press('Escape');
  await t.wait(300);
  const left = await t.eval(() => [...window.__dbg.i18n.missing]);
  if (left.length) console.log('    untranslated:', left.join(' | '));

  // the dictionary files themselves: no string translated two different ways (the later file would silently win),
  // and every mention of a character uses that character's Japanese name
  const dir = new URL('../../static/lang/ja/', import.meta.url);
  const seen = new Map(), twice = [];
  for (const f of readdirSync(dir).filter(f => f.endsWith('.json')).sort()) {
    for (const [k, v] of Object.entries(JSON.parse(readFileSync(new URL(f, dir), 'utf8')))) {
      if (seen.has(k) && seen.get(k).v !== v) twice.push(`"${k.slice(0, 50)}" in ${seen.get(k).f} and ${f}`);
      seen.set(k, { f, v });
    }
  }
  t.check(!twice.length, `translated twice, differently: ${twice.slice(0, 5).join('; ')}`);
  // English name → the Japanese family or given name (either may be used)
  const PEOPLE = {
    Gojo: '五条|悟', Satoru: '五条|悟', Itadori: '虎杖|悠仁', Yuji: '虎杖|悠仁', Megumi: '伏黒|恵', Fushiguro: '伏黒|恵|甚爾', Toji: '伏黒|甚爾',
    Kugisaki: '釘崎|野薔薇', Nobara: '釘崎|野薔薇', Sukuna: '宿儺', Okkotsu: '乙骨|憂太', Yuta: '乙骨|憂太', Maki: '真希|禪院', Mai: '真依|禪院',
    Naoya: '直哉|禪院', Inumaki: '狗巻|棘', Toge: '狗巻|棘', Todo: '東堂|葵', Aoi: '東堂|葵', Hakari: '秤|金次', Kinji: '秤|金次', Nanami: '七海|建人',
    Kento: '七海|建人', Geto: '夏油|傑', Suguru: '夏油|傑', Choso: '脹相', Panda: 'パンダ', Mahito: '真人', Kenjaku: '羂索', Uraume: '裏梅', Jogo: '漏瑚',
    Hanami: '花御', Yaga: '夜蛾|学長', Ieiri: '家入|硝子', Shoko: '家入|硝子', Ijichi: '伊地知|潔高', Higuruma: '日車|寛見', Kashimo: '鹿紫雲',
    Ishigori: '石流|龍', Yoshino: '吉野|順平', Junpei: '吉野|順平', Miwa: '三輪|霞', Kamo: '加茂|憲紀', Mahoraga: '魔虚羅', Dagon: '陀艮', Eso: '壊相', Kechizu: '血塗',
  };
  const wrongName = [];
  let mentions = 0;
  for (const [k, { v }] of seen) {
    for (const [en, ja] of Object.entries(PEOPLE)) {
      if (!new RegExp(`(?<![A-Za-z])${en}(?![A-Za-z])`).test(k)) continue;
      mentions++;
      if (!new RegExp(ja).test(v)) wrongName.push(`${en}: "${k.slice(0, 40)}" → "${v.slice(0, 30)}"`);
    }
  }
  t.check(mentions > 300 && !wrongName.length, `${mentions} name mentions; not using the Japanese name: ${wrongName.slice(0, 5).join('; ')}`);
  t.note(`${dictSize} strings, ${left.length} seen untranslated, ${mentions} name mentions consistent`);

  // back to English for the other suites
  await t.eval(() => {
    const k = 'cursedChronicles.settings';
    const s = JSON.parse(localStorage.getItem(k) ?? '{}');
    s.lang = 'en';
    localStorage.setItem(k, JSON.stringify(s));
  });
}
