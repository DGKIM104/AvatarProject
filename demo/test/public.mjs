// 公開したアバター用画面のテスト。.env の LiveKit クラウドを使う（無料枠を少し使う）。
import { chromium } from 'playwright-core';
import { spawn } from 'node:child_process';
const srv = spawn(process.execPath, ['server.mjs'], { env: { ...process.env, PORT: '5198' }, stdio: ['ignore', 'pipe', 'inherit'] });
await new Promise((r) => srv.stdout.once('data', r));
const br = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'] });
try {
  const l = await (await fetch('http://localhost:5198/api/links', { method: 'POST' })).json();
  const op = await (await br.newContext()).newPage(), av = await (await br.newContext()).newPage(), hosts = new Set();
  av.on('request', (r) => { if (r.url().includes('token') && r.url().includes('github')) hosts.add('許可証が GitHub に送られた'); });
  await op.goto(l.operators[0]); await op.click('#join'); await av.goto(l.avatarPublic); await av.click('#start');
  await op.waitForFunction(() => window.__row?.width && window.__row.fps > 0 && window.__row.ping_ms, null, { timeout: 25000 });
  const r = await op.evaluate(() => window.__row);
  console.log('OK   公開した画面から映像が届く', new URL(l.avatarPublic).origin, `${r.width}x${r.height} ${r.fps}枚 往復${r.ping_ms}ms`);
  console.log(hosts.size ? 'NG   ' + [...hosts] : 'OK   許可証は GitHub に送られていない'); if (hosts.size) process.exitCode = 1;
} catch (e) { console.log('NG  ', e.message); process.exitCode = 1; } finally { await br.close(); srv.kill(); }
