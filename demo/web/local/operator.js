const L = LivekitClient, $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.hash.slice(1));
const enc = new TextEncoder(), dec = new TextDecoder(), v = $('v');
const epoch = () => performance.timeOrigin + performance.now();
const median = (a) => { if (!a.length) return null; const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return Math.round(s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2); };
let room, pub, track, prev = null, up = {}, paused = false, reason = '', lastFrame = 0, rows = [], recording = false, seq = 0;
let cmdRtt = [], ping = null, latAll = [], latSec = [];
const sent = new Map();
const send = (o) => room?.state === 'connected' && room.localParticipant.publishData(enc.encode(JSON.stringify(o)), { reliable: true, destinationIdentities: ['avatar'] }).catch(() => {});
const log = (s) => { const d = document.createElement('div'); d.textContent = `${new Date().toLocaleTimeString()} ${s}`; $('log').prepend(d); while ($('log').children.length > 8) $('log').lastChild.remove(); };

for (const text of ['右を見せてください', '左を見せてください', 'もっと近づいてください', '止まってください']) {
  const b = document.createElement('button'); b.textContent = text; $('btns').append(b);
  b.onclick = () => { const id = ++seq; sent.set(id, { at: performance.now(), text }); send({ t: 'cmd', id, text }); log(`送信：${text}`); };
}

function onData(payload, from) {
  if (from?.identity !== 'avatar') return;
  let m; try { m = JSON.parse(dec.decode(payload)); } catch { return; }
  const s = sent.get(m.id), ms = s && Math.round(performance.now() - s.at);
  if (m.t === 'pong' && s) { ping = ms; sent.delete(m.id); }
  if (m.t === 'ack' && s) { cmdRtt.push(ms); log(`iPhone に届いた：${s.text}（往復 ${ms} ms）`); }
  if (m.t === 'reply' && s) { log(`返事：${m.text}（${s.text}、${(ms / 1000).toFixed(1)} 秒）`); sent.delete(m.id); }
  if (m.t === 'state') { paused = m.paused; reason = m.reason; }
  if (m.t === 'up') up = m;
}

// ---- 映像の遅れ：QR コードの時刻が映像に初めて現れた瞬間との差
const cv = document.createElement('canvas'), cx = cv.getContext('2d', { willReadFrequently: true });
let lastTs = 0, lastPresented = 0, shown = new Set(), drawAt = 0;
function drawCode() {
  if ($('over').hidden) return;
  const now = epoch();
  if (now - drawAt >= 200) {
    drawAt = now; const ts = Math.round(now), q = qrcode(1, 'M'); q.addData(String(ts), 'Numeric'); q.make();
    const n = q.getModuleCount(), c = $('code'), g = c.getContext('2d'); c.width = c.height = n + 8;
    g.fillStyle = '#fff'; g.fillRect(0, 0, n + 8, n + 8); g.fillStyle = '#000';
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) g.fillRect(x + 4, y + 4, 1, 1);
    shown.add(ts); if (shown.size > 100) shown.delete(shown.values().next().value);
  }
  requestAnimationFrame(drawCode);
}
function onFrame(_, meta) {
  const at = epoch(); lastFrame = performance.now();
  if (!$('over').hidden && v.videoWidth) {
    const w = 640, h = Math.round(w * v.videoHeight / v.videoWidth); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    cx.drawImage(v, 0, 0, w, h);
    const r = jsQR(cx.getImageData(0, 0, w, h).data, w, h, { inversionAttempts: 'dontInvert' }), ts = r && Number(r.data);
    const ours = window.__acceptAnyCode || shown.has(ts); // __acceptAnyCode は自動テスト用
    if (ours && ts > lastTs) {
      // 直前のフレームも調べていたときだけ使う。間が空くと「初めて現れた瞬間」がわからない
      if (lastTs && meta.presentedFrames - lastPresented <= 2 && at - ts < 10000) { latAll.push(at - ts); latSec.push(at - ts); if (latAll.length > 50) latAll.shift(); }
      lastTs = ts;
    }
    lastPresented = meta.presentedFrames;
    $('big').textContent = latAll.length ? `${median(latAll)} ms` : '—'; $('cnt').textContent = `直近 ${latAll.length} 回`;
  }
  v.requestVideoFrameCallback(onFrame);
}
v.requestVideoFrameCallback(onFrame);
$('lat').onclick = () => { latAll = []; lastTs = 0; $('over').hidden = false; drawCode(); };
$('close').onclick = () => { $('over').hidden = true; };

async function tick() {
  const gap = performance.now() - lastFrame, stale = !lastFrame || gap > 3000 || paused;
  $('stale').hidden = !stale;
  if (stale) $('stale').textContent = paused ? `アバターが一時停止中です${reason ? `（${reason}）` : ''}` : !lastFrame ? '映像を待っています' : `新しい映像が ${Math.round(gap / 1000)} 秒届いていません（最後：${new Date(Date.now() - gap).toLocaleTimeString()}）`;
  const row = { time: new Date().toISOString(), label: $('label').value, quality: $('q').value };
  if (track?.receiver && room.state === 'connected') {
    const s = await track.receiver.getStats(), all = [...s.values()], x = all.find((i) => i.type === 'inbound-rtp' && i.kind === 'video'), now = performance.now();
    if (x) {
      if (prev && x.bytesReceived >= prev.x.bytesReceived) {
        const d = (k) => (x[k] || 0) - (prev.x[k] || 0), n = d('jitterBufferEmittedCount');
        Object.assign(row, { width: x.frameWidth, height: x.frameHeight, codec: (s.get(x.codecId)?.mimeType || '').replace('video/', ''), decoder: x.decoderImplementation || '', decode_ms: d('framesDecoded') ? +(d('totalDecodeTime') * 1000 / d('framesDecoded')).toFixed(1) : '', fps: Math.round(d('framesDecoded') * 1000 / (now - prev.now)), down_kbps: Math.round(d('bytesReceived') * 8 / (now - prev.now)), lost: d('packetsLost'),
          buffer_ms: n ? Math.round(d('jitterBufferDelay') * 1000 / n) : '', freezes: x.freezeCount || 0, freeze_sec: +(x.totalFreezesDuration || 0).toFixed(2) });
      }
      prev = { x, now };
    }
    const tr = all.find((i) => i.type === 'transport' && i.selectedCandidatePairId), p = tr && s.get(tr.selectedCandidatePairId);
    if (p) { row.op_rtt_ms = Math.round((p.currentRoundTripTime || 0) * 1000); const c = s.get(p.localCandidateId); if (c) row.op_route = `${c.candidateType}/${c.relayProtocol || c.protocol}`; }
  }
  Object.assign(row, { latency_ms: median(latSec) ?? '', cmd_rtt_ms: median(cmdRtt) ?? '', ping_ms: ping ?? '', stale: stale ? 1 : 0, paused: paused ? 1 : 0, av_rtt_ms: up.rtt ?? '', av_route: up.route || '', av_cam: up.cam || '', av_limit: up.limit || '', av_codec: up.codec || '', av_encoder: up.enc || '' });
  const ls = Object.values(up.layers || {}).sort((a, b) => b.h - a.h); row.up_kbps = ls.reduce((a, l) => a + l.kbps, 0); row.up_layers = ls.map((l) => `${l.h}p:${l.kbps}`).join(' ');
  latSec = []; cmdRtt = []; ping = null; up = {};
  row.who = room?.localParticipant?.identity || ''; show(row);
  $('sum').textContent = row.width ? `${row.width}×${row.height}　下り ${row.down_kbps} kbps　往復 ${row.ping_ms || '—'} ms` : '';
  if (recording) { rows.push(row); $('n').textContent = `${rows.length} 秒`; $('save').disabled = false; }
  const id = ++seq; if (room?.state === 'connected') { sent.set(id, { at: performance.now(), text: '' }); send({ t: 'ping', id }); }
  if (sent.size > 200) sent.delete(sent.keys().next().value);
  window.__row = row;
}
function show(r) {
  const f = (x, u = '') => (x === '' || x == null ? '—' : `${x}${u}`), t = $('t'); t.textContent = '';
  for (const [k, val] of [['届いた映像', r.width ? `${r.width}×${r.height} ${r.fps}枚` : '—'], ['圧縮 / 復元の時間', `${f(r.codec)} / ${f(r.decode_ms, ' ms')}`], ['iPhone のカメラ', f(r.av_cam)], ['下り', f(r.down_kbps, ' kbps')], ['上り（全段）', f(r.up_kbps, ' kbps')], ['上りの段', f(r.up_layers)], ['送信の制限', f(r.av_limit)], ['映像の遅れ', f(r.latency_ms, ' ms')], ['iPhone との往復', f(r.ping_ms, ' ms')], ['受信の待ち時間', f(r.buffer_ms, ' ms')], ['途切れ（累計）', f(r.freezes, ` 回 / ${r.freeze_sec} 秒`)], ['失われたデータ', f(r.lost, ' 個')], ['通り道 iPhone / PC', `${f(r.av_route)} / ${f(r.op_route)}`]]) {
    const tr = t.insertRow(); tr.insertCell().textContent = k; tr.insertCell().textContent = val;
  }
}
$('full').onclick = () => v.requestFullscreen();
const setQ = () => pub?.setVideoQuality(Number($('q').value)); $('q').onchange = setQ;
$('snd').onchange = () => { for (const a of document.querySelectorAll('audio')) a.muted = !$('snd').checked; };
$('mic').onchange = () => room?.localParticipant.setMicrophoneEnabled($('mic').checked).catch((e) => log('マイクを使えません：' + e.message));
$('join').onclick = async () => {
  $('join').disabled = true;
  try {
    room = new L.Room({ adaptiveStream: false });
    room.on(L.RoomEvent.DataReceived, onData).on(L.RoomEvent.ConnectionStateChanged, (s) => { $('conn').textContent = { connected: '接続中', reconnecting: 'つなぎ直しています', signalReconnecting: 'つなぎ直しています', disconnected: '切れました' }[s] || s; })
      .on(L.RoomEvent.TrackSubscribed, (t, p) => { if (t.kind === 'video') { track = t; pub = p; prev = null; t.attach(v); setQ(); } else { const a = t.attach(); a.muted = !$('snd').checked; document.body.append(a); } })
      .on(L.RoomEvent.ParticipantDisconnected, (p) => { if (p.identity === 'avatar') log('アバターが抜けました'); });
    await room.connect(params.get('url'), params.get('token')); $('me').textContent = room.localParticipant.identity.replace('operator-', '操作者 '); await room.startAudio();
  } catch (e) { $('conn').textContent = '接続できません：' + e.message; $('join').disabled = false; }
};
$('rec').onclick = () => { recording = !recording; if (recording) { rows = []; } $('rec').textContent = recording ? '記録を止める' : '記録を始める'; };
$('save').onclick = () => {
  const cols = ['time', 'label', 'who', 'quality', 'width', 'height', 'fps', 'down_kbps', 'up_kbps', 'up_layers', 'latency_ms', 'cmd_rtt_ms', 'ping_ms', 'buffer_ms', 'op_rtt_ms', 'av_rtt_ms', 'lost', 'freezes', 'freeze_sec', 'stale', 'paused', 'av_limit', 'av_cam', 'codec', 'decoder', 'decode_ms', 'av_encoder', 'av_route', 'op_route'];
  const q = (x) => `"${String(x ?? '').replaceAll('"', '""')}"`, csv = '\ufeff' + [cols.join(','), ...rows.map((r) => cols.map((c) => q(r[c])).join(','))].join('\r\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); a.download = `測定_${new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-')}.csv`; a.click(); URL.revokeObjectURL(a.href);
};
// 並べた画面の中では、小さく表示して自動でつなぐ
if (window.top !== window) { document.documentElement.classList.add('mini'); if (params.get('q')) $('q').value = params.get('q'); $('join').click(); }
setInterval(() => tick().catch(console.error), 1000);
