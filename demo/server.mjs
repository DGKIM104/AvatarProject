// PC の中だけで動く。鍵を使って許可証を作り、画面を配る。
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { randomBytes } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { AccessToken, TrackSource } from 'livekit-server-sdk';

const root = path.dirname(fileURLToPath(import.meta.url));
if (existsSync(path.join(root, '.env'))) process.loadEnvFile(path.join(root, '.env'));
const PORT = Number(process.env.PORT || 5173);

const files = {
  '/': 'web/local/start.html',
  '/operator': 'web/local/operator.html',
  '/multi': 'web/local/multi.html',
  '/operator.js': 'web/local/operator.js',
  '/avatar/': 'web/avatar/index.html',
  '/avatar/avatar.js': 'web/avatar/avatar.js',
  '/avatar/livekit-client.umd.js': 'web/avatar/livekit-client.umd.js',
  '/vendor/jsQR.js': 'node_modules/jsqr/dist/jsQR.js',
  '/vendor/qrcode.js': 'node_modules/qrcode-generator/dist/qrcode.js',
};
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8' };

async function token(room, identity, sources) {
  const t = new AccessToken(process.env.LIVEKIT_API_KEY, process.env.LIVEKIT_API_SECRET, { identity, ttl: '4h' });
  t.addGrant({ room, roomJoin: true, canPublish: true, canPublishSources: sources, canSubscribe: true, canPublishData: true });
  return t.toJwt();
}

async function links(count) {
  const { LIVEKIT_URL, LIVEKIT_API_KEY, LIVEKIT_API_SECRET, PUBLIC_BASE_URL } = process.env;
  if (!LIVEKIT_URL || LIVEKIT_URL.includes('xxxxx') || !LIVEKIT_API_KEY || !LIVEKIT_API_SECRET)
    return { error: 'demo/.env に LIVEKIT_URL、LIVEKIT_API_KEY、LIVEKIT_API_SECRET を書いてから、起動し直してください。' };
  const room = 'demo-' + randomBytes(12).toString('hex');
  const hash = (t) => '#' + new URLSearchParams({ url: LIVEKIT_URL, token: t });
  const a = hash(await token(room, 'avatar', [TrackSource.CAMERA, TrackSource.MICROPHONE]));
  // 操作者ごとに別の名前にする。同じ名前で入ると、先の人が切り離される
  const ops = await Promise.all(Array.from({ length: count }, (_, i) => token(room, `operator-${i + 1}`, [TrackSource.MICROPHONE])));
  const local = `http://localhost:${PORT}`;
  return {
    operators: ops.map((t) => `${local}/operator${hash(t)}`),
    avatarLocal: `${local}/avatar/${a}`,
    avatarPublic: PUBLIC_BASE_URL ? `${PUBLIC_BASE_URL.replace(/\/+$/, '')}/${a}` : null,
  };
}

http.createServer(async (req, res) => {
  try {
    // ほかのサイトから許可証を取られないように、localhost 以外の呼び名を断る
    if (!/^(localhost|127\.0\.0\.1):\d+$/.test(req.headers.host || '')) { res.writeHead(403).end(); return; }
    const u = new URL(req.url, 'http://localhost'), p = u.pathname;
    if (p === '/api/links' && req.method === 'POST') {
      res.writeHead(200, { 'content-type': 'application/json', 'cache-control': 'no-store' }).end(JSON.stringify(await links(Math.min(20, Math.max(1, Math.trunc(Number(u.searchParams.get('n'))) || 1)))));
      return;
    }
    if (!files[p]) { res.writeHead(404).end('not found'); return; }
    res.writeHead(200, { 'content-type': types[path.extname(files[p])], 'cache-control': 'no-store' }).end(await readFile(path.join(root, files[p])));
  } catch (e) { console.error(e); if (!res.headersSent) res.writeHead(500); res.end('error'); }
}).listen(PORT, '127.0.0.1', () => console.log(`http://localhost:${PORT} を Chrome で開いてください`));
