// 1:N のテスト。--cloud を付けると .env の LiveKit クラウドを使う。
import { chromium } from 'playwright-core';
import { spawn } from 'node:child_process';
const ok = (c, m, d = '') => { console.log(`${c ? 'OK  ' : 'NG  '} ${m} ${d}`); if (!c) process.exitCode = 1; };
const cloud = process.argv.includes('--cloud'), N = 6;
const srv = spawn(process.execPath, ['server.mjs'], { env: { ...process.env, PORT: '5197', ...(cloud ? {} : { LIVEKIT_URL: 'ws://127.0.0.1:7880', LIVEKIT_API_KEY: 'devkey', LIVEKIT_API_SECRET: 'secret' }) }, stdio: ['ignore', 'pipe', 'inherit'] });
await new Promise((r) => srv.stdout.once('data', r));
const br = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'] });
try {
  const c = await br.newContext(), s = await c.newPage(); await s.goto('http://localhost:5197/'); await s.selectOption('#n', String(N)); await s.click('#make');
  const [m] = await Promise.all([c.waitForEvent('page'), s.click('#multi')]);
  const av = await (await br.newContext()).newPage(); for (const p of [m, av]) p.on('pageerror', (e) => ok(false, '画面のエラー', e.message));
  await av.goto(await s.getAttribute('#av', 'href')); await av.click('#start');
  const f = []; for (let i = 0; i < 40 && f.length < N; i++) { await m.waitForTimeout(250); f.splice(0, 9, ...m.frames().filter((x) => x.url().includes('/operator'))); }
  const rows = () => Promise.all(f.map((x) => x.evaluate(() => window.__row || {})));
  let r; for (let i = 0; i < 25; i++) { await m.waitForTimeout(1000); r = await rows(); if (r.every((x) => x.fps > 0) && new Set(r.map((x) => x.height)).size === 3) break; }
  ok(r.length === N && r.every((x) => x.fps > 0), `${N} 人全員に映像が届く`, r.map((x) => `${x.height}p`).join(' '));
  ok(r[0].height > r[1].height && r[1].height > r[2].height, '操作者ごとに違う段が届く');
  if (process.env.SHOT) await m.screenshot({ path: process.env.SHOT, fullPage: true });
  const up = async () => Math.round((await Promise.all(Array.from({ length: 4 }, async (_, i) => { await m.waitForTimeout(1000 * (i + 1)); return (await rows())[0].up_kbps; }))).reduce((a, b) => a + b, 0) / 4);
  const u6 = await up(); await m.evaluate(() => [...document.querySelectorAll('iframe')].slice(3).forEach((x) => x.remove())); await m.waitForTimeout(3000); f.splice(3); const u3 = await up();
  ok(u6 < 5200 && Math.abs(u6 - u3) / u3 < 0.35, '人数を減らしても上りはほぼ同じ', `6 人 ${u6} kbps、3 人 ${u3} kbps`);
  const press = (x, t) => x.evaluate((t) => [...document.querySelectorAll('#btns button')].find((b) => b.textContent.includes(t)).click(), t);
  await press(f[0], '右'); await press(f[1], '右'); await press(f[2], '左');
  await av.waitForFunction(() => /2 人.*ほか 1 件/.test(document.getElementById('msg').textContent), null, { timeout: 5000 }).catch(() => {}); ok(/右.*2 人.*ほか 1 件/.test(await av.textContent('#msg')), '同じ指示がまとまる', await av.textContent('#msg'));
  await av.click('#ok'); await m.waitForTimeout(1000); const got = await Promise.all(f.map((x) => x.evaluate(() => (document.getElementById('log').textContent.match(/返事：/g) || []).length)));
  ok(got.join() === '1,1,0', '返事は、まとめに入った人だけに届く', got.join());
} catch (e) { ok(false, '途中で止まりました', e.message); } finally { await br.close(); srv.kill(); }
