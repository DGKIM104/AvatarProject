// リンク作成画面のテスト（LiveKit は不要）
import { chromium } from 'playwright-core';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
const jsQR = createRequire(import.meta.url)('jsqr');
const ok = (c, m, d = '') => { console.log(`${c ? 'OK  ' : 'NG  '} ${m} ${d}`); if (!c) process.exitCode = 1; };
const run = async (port, env) => { const s = spawn(process.execPath, ['server.mjs'], { env: { ...process.env, PORT: port, ...env }, stdio: ['ignore', 'pipe', 'inherit'] }); await new Promise((r) => s.stdout.once('data', r)); return s; };
const a = await run('5201', { LIVEKIT_URL: 'wss://xxxxx.livekit.cloud', LIVEKIT_API_KEY: '', LIVEKIT_API_SECRET: '' });
const b = await run('5202', { LIVEKIT_URL: 'wss://test.livekit.cloud', LIVEKIT_API_KEY: 'k', LIVEKIT_API_SECRET: 'himitsu-himitsu-himitsu-himitsu-1', PUBLIC_BASE_URL: 'https://example.com/demo/' });
const br = await chromium.launch({ channel: 'chrome', headless: true });
try {
  const p = await br.newPage(); await p.goto('http://localhost:5201/'); await p.click('#make'); await p.waitForSelector('.err'); ok(true, '鍵がないと案内が出る');
  await p.goto('http://localhost:5202/'); await p.click('#make'); await p.waitForSelector('#qr svg');
  await p.addScriptTag({ url: '/vendor/jsQR.js' });
  const text = await p.evaluate(async () => { const s = new XMLSerializer().serializeToString(document.querySelector('#qr svg')), i = new Image(); i.src = 'data:image/svg+xml,' + encodeURIComponent(s); await i.decode(); const c = document.createElement('canvas'); c.width = c.height = 1000; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 1000, 1000); g.drawImage(i, 0, 0, 1000, 1000); return jsQR(g.getImageData(0, 0, 1000, 1000).data, 1000, 1000)?.data; });
  ok(text?.startsWith('https://example.com/demo/#url='), 'QR コードが公開先のリンクになる', text?.slice(0, 45));
  const g = JSON.parse(Buffer.from(new URLSearchParams(text.split('#')[1]).get('token').split('.')[1], 'base64url')); ok(!JSON.stringify(g).includes('himitsu') && g.video.canPublishSources.length === 2, '許可証に鍵が入っていない', `期限 ${(g.exp - g.nbf) / 3600} 時間`);
  const http = await import('node:http'); const code = await new Promise((r) => http.request({ port: 5202, host: '127.0.0.1', path: '/api/links', method: 'POST', agent: false, headers: { host: 'evil.example:5202' } }, (x) => { x.resume(); x.on('end', () => r(x.statusCode)); }).end()); ok(code === 403, 'ほかの名前で呼ばれたら断る', String(code));
} catch (e) { ok(false, '途中で止まりました', e.message); } finally { await br.close(); a.kill(); b.kill(); }
