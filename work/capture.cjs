// Capture real gameplay of game.html with Playwright (chromium from
// ~/workspace/makefun/node_modules). An autoplayer steers toward the widest
// gap (it reads rock positions through the page's read-only debug hook),
// then idles so a rock hits, then restarts with R and plays again.
// Video: 540x960 webm.
const { chromium } = require('playwright');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const sleep = ms => new Promise(r => setTimeout(r, ms));

(async () => {
  const browser = await chromium.launch({ args: ['--no-sandbox'] });
  const ctx = await browser.newContext({
    viewport: { width: 540, height: 960 },
    recordVideo: { dir: path.join(ROOT, 'work', 'gameplay'), size: { width: 540, height: 960 } },
  });
  const page = await ctx.newPage();
  page.on('console', m => { if (m.type() === 'error') console.log('PAGE ERROR:', m.text()); });
  page.on('pageerror', e => console.log('PAGEERROR:', String(e)));
  await page.goto('file://' + path.join(ROOT, 'game.html'));
  await sleep(1200);

  const state = () => page.evaluate(() => window.__starDodge.state);

  // Steer with a hard time-to-impact rule: a candidate x is deadly if any
  // rock will reach the rocket's altitude within 0.6 s while overlapping it.
  async function autoplay(ms) {
    const t0 = Date.now();
    let heldX = null;
    const setKey = async (k) => {
      if (heldX === k) return;
      if (heldX) await page.keyboard.up(heldX);
      heldX = k;
      if (k) await page.keyboard.down(k);
    };
    while (Date.now() - t0 < ms) {
      const s = await state();
      if (s.over) break;
      let bestX = s.rocket.x, bestScore = -1e9;
      for (let x = 36; x <= 504; x += 12) {
        let clearance = 1e9, deadly = false;
        for (const r of s.rocks) {
          const dy = s.rocket.y - r.y;
          if (dy < -40) continue; // rock below the rocket: irrelevant
          const ttc = dy / r.vy;
          const gap = Math.abs(r.x - x) - r.r - 20;
          if (ttc < 0.8 && gap < 0) { deadly = true; break; }
          clearance = Math.min(clearance, gap);
        }
        if (deadly) continue;
        // clearance beyond ~110 px is "enough": prefer staying near centre
        // instead of fleeing to a wall (walls are traps).
        let score = Math.min(clearance, 110) - Math.abs(x - 270) * 0.3 - Math.abs(x - s.rocket.x) * 0.05;
        if (x < 60 || x > 480) score -= 25;
        if (score > bestScore) { bestScore = score; bestX = x; }
      }
      const kx = bestX < s.rocket.x - 12 ? 'ArrowLeft' : bestX > s.rocket.x + 12 ? 'ArrowRight' : null;
      await setKey(kx);
      await sleep(110);
    }
    await setKey(null);
  }

  // --- run 1: autoplay ~16 s ---
  let shot1 = false, shot2 = false;
  const t1 = Date.now();
  const play1 = autoplay(16000);
  const shots = (async () => {
    while (Date.now() - t1 < 16000) {
      const s = await state();
      if (!shot1 && s.elapsed > 5) { await page.screenshot({ path: path.join(ROOT, 'screenshots', '1-playing.jpg') }); shot1 = true; }
      if (!shot2 && s.elapsed > 11) { await page.screenshot({ path: path.join(ROOT, 'screenshots', '2-dodging.jpg') }); shot2 = true; }
      if (s.over) break;
      await sleep(400);
    }
  })();
  await Promise.all([play1, shots]);
  console.log('run1:', JSON.stringify(await state().then(s => ({ score: s.score, over: s.over, elapsed: +s.elapsed.toFixed(1), dodged: s.dodged }))));

  // --- idle until a rock hits (max 25 s) ---
  const t2 = Date.now();
  while (Date.now() - t2 < 25000) {
    const s = await state();
    if (s.over) break;
    await sleep(500);
  }
  console.log('after idle:', JSON.stringify(await state().then(s => ({ score: s.score, over: s.over, elapsed: +s.elapsed.toFixed(1) }))));
  await page.screenshot({ path: path.join(ROOT, 'screenshots', '3-gameover.jpg') });
  await sleep(1500);

  // --- restart with R and autoplay again ~9 s ---
  await page.keyboard.press('r');
  await sleep(800);
  await autoplay(9000);
  console.log('run2:', JSON.stringify(await state().then(s => ({ score: s.score, over: s.over, elapsed: +s.elapsed.toFixed(1), dodged: s.dodged }))));
  await page.screenshot({ path: path.join(ROOT, 'screenshots', '4-restart.jpg') });
  await sleep(500);
  await ctx.close();
  await browser.close();
  console.log('DONE');
})().catch(e => { console.error('CAPTURE FAILED:', e); process.exit(1); });
