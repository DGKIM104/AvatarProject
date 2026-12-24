// 手順 1：PC の中だけの自動テスト。先に livekit-server --dev を起動しておく。
// --cloud を付けると .env の LiveKit クラウドを使う（無料枠を少し使う）。
import { chromium } from 'playwright-core';
import { spawn } from 'node:child_process';
const ok = (c, m, d = '') => { console.log(`${c ? 'OK  ' : 'NG  '} ${m} ${d}`); if (!c) process.exitCode = 1; };
const srv = spawn(process.execPath, ['server.mjs'], { env: { ...process.env, PORT: '5199', ...(process.argv.includes('--cloud') ? {} : { LIVEKIT_URL: 'ws://127.0.0.1:7880', LIVEKIT_API_KEY: 'devkey', LIVEKIT_API_SECRET: 'secret' }) }, stdio: ['ignore', 'pipe', 'inherit'] });
await new Promise((r) => srv.stdout.once('data', r));
const br = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--autoplay-policy=no-user-gesture-required'] });
try {
  const l = await (await fetch('http://localhost:5199/api/links', { method: 'POST' })).json();
  const c1 = await br.newContext(), c2 = await br.newContext(), op = await c1.newPage(), av = await c2.newPage();
  for (const [n, p] of [['操作者', op], ['アバター', av]]) p.on('pageerror', (e) => ok(false, `${n}の画面のエラー`, e.message));
  // iPhone の代わりに、今の時刻の QR コードを描いた映像を送る
  await av.addInitScript(() => {
    const orig = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
    navigator.mediaDevices.getUserMedia = async (c) => {
      if (!c.video) return orig(c);
      const cv = Object.assign(document.createElement('canvas'), { width: c.video.width?.ideal || c.video.width || 1920, height: c.video.height?.ideal || c.video.height || 1080 }), g = cv.getContext('2d'); g.scale(cv.width / 1920, cv.height / 1080); let last = 0, ts = 0;
      const draw = () => { const now = performance.timeOrigin + performance.now(); if (now - last > 200) { last = now; ts = Math.round(now); }
        g.fillStyle = '#fff'; g.fillRect(0, 0, 1920, 1080); const q = qrcode(1, 'M'); q.addData(String(ts), 'Numeric'); q.make(); const n = q.getModuleCount(); g.fillStyle = '#000';
        for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) g.fillRect(560 + x * 34, 180 + y * 34, 34, 34); g.fillRect(now / 5 % 1900, 1000, 40, 40); };
      draw(); const id = setInterval(draw, 33), st = cv.captureStream(30), t = st.getVideoTracks()[0], stop = t.stop.bind(t); t.stop = () => { clearInterval(id); stop(); }; return st;
    };
  });
  await av.route('**/avatar.js*', async (r) => { const q = await (await fetch('http://localhost:5199/vendor/qrcode.js')).text(), a = await (await fetch('http://localhost:5199/avatar/avatar.js')).text(); await r.fulfill({ contentType: 'text/javascript', body: q + '\n' + a }); });
  await op.goto(l.operators[0]); await op.click('#join'); await av.goto(l.avatarLocal); const size = process.argv.find((x) => x.startsWith('--size='))?.slice(7) || 'fhd', H = size === 'fhd' ? 1080 : 2160; await av.selectOption('#size', size); if (process.argv.includes('--h265')) await av.selectOption('#codec', 'h265'); if (process.argv.includes('--all')) await av.check('#all'); if (process.argv.includes('--vp8')) await av.selectOption('#codec', 'vp8'); await av.click('#start'); await av.waitForFunction(() => !document.getElementById('live').hidden || document.getElementById('err').textContent, null, { timeout: 10000 }); const err = await av.textContent('#err'); if (err) throw new Error(err);
  await op.waitForFunction(() => window.__row?.width, null, { timeout: 20000 }); const t0 = Date.now(), seen = []; let r;
  do { await op.waitForTimeout(1000); r = await op.evaluate(() => window.__row); seen.push(r.height); } while (r.height !== H && Date.now() - t0 < Number(process.env.WAIT || 30) * 1000);
  console.log('     届いた高さ（1 秒ごと）', seen.join(' '));
  ok(r.height === H, `${H}p が届く`, JSON.stringify({ codec: r.codec, decode: r.decode_ms, cam: r.av_cam, limit: r.av_limit, ping: r.ping_ms, rtt: r.op_rtt_ms, buffer: r.buffer_ms, avRoute: r.av_route, h: r.height, fps: r.fps, down: r.down_kbps, up: r.up_layers, route: r.op_route }));
  if (process.argv.includes('--all')) { await op.waitForTimeout(2000); r = await op.evaluate(() => window.__row); ok(r.up_layers.split(' ').length === 3 && !/:0\b/.test(r.up_layers), '3 段すべて送る', r.up_layers); }
  await op.evaluate(() => { window.__acceptAnyCode = true; }); await op.click('#lat'); await op.waitForTimeout(5000);
  const lat = await op.textContent('#big'), n = await op.textContent('#cnt'); ok(/^\d+ ms$/.test(lat) && parseInt(lat) < 500, '映像の遅れを測れる', `${lat} ${n}`); await op.click('#close');
  await op.click('#btns button'); await av.waitForFunction(() => document.getElementById('msg').textContent.includes('右'), null, { timeout: 5000 }); await av.click('#ok'); await op.waitForFunction(() => document.getElementById('log').textContent.includes('返事：了解'), null, { timeout: 5000 }); ok(true, '指示と返事が届く', await op.evaluate(() => [...document.querySelectorAll('#log div')].map((d) => d.textContent).find((x) => x.includes('往復'))));
  if (size !== '4k1') { await op.selectOption('#q', '0'); await op.waitForFunction(() => window.__row?.height === 360, null, { timeout: 15000 }).then(() => ok(true, '低画質に切り替わる')).catch(() => ok(false, '低画質に切り替わる')); await op.selectOption('#q', '2'); }
  await av.click('#pause'); await op.waitForFunction(() => document.getElementById('stale').textContent.includes('一時停止') && !document.getElementById('stale').hidden, null, { timeout: 5000 }); ok(true, '一時停止が表示される');
  const live = await av.evaluate(() => video.mediaStreamTrack.readyState); ok(live === 'ended', '一時停止でカメラが止まる', live);
  await av.click('#pause'); await op.waitForFunction(() => document.getElementById('stale').hidden, null, { timeout: 10000 }); ok(true, '再開で映像が戻る');
  await op.click('#rec'); await op.waitForTimeout(2500); const [d] = await Promise.all([op.waitForEvent('download'), op.click('#save')]); ok(d.suggestedFilename().endsWith('.csv'), 'CSV を保存できる', d.suggestedFilename());
  await av.evaluate(() => { Object.defineProperty(document, 'hidden', { value: true, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); }); await op.waitForFunction(() => document.getElementById('stale').textContent.includes('見えなくなりました'), null, { timeout: 5000 }); ok(true, '画面を隠すと自動で一時停止する');
  if (process.env.SHOT) await op.screenshot({ path: process.env.SHOT });
} catch (e) { ok(false, 'テストが途中で止まりました', e.message); }
finally { await br.close(); srv.kill(); }
