const L = LivekitClient, $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.hash.slice(1));
const enc = new TextEncoder(), dec = new TextDecoder();
let room, video, audio, paused = false, queue = [], prev = {}, timer, lock, chain = Promise.resolve();
const show = (t) => { $('st').textContent = t; };
// to を省くと全員に、書くとその操作者だけに送る
const send = (o, to) => room?.state === 'connected' && room.localParticipant.publishData(enc.encode(JSON.stringify(o)), { reliable: true, ...(to ? { destinationIdentities: [to] } : {}) }).catch(() => {});

// top：一番上の段。layers：その下の段（小さい順）
const SIZES = {
  fhd: { w: 1920, h: 1080, bps: 3_000_000, layers: [[640, 360, 500_000, 20], [1280, 720, 1_500_000, 30]] },
  '4k1': { w: 3840, h: 2160, bps: 8_000_000, layers: [] },
  '4k3': { w: 3840, h: 2160, bps: 8_000_000, layers: [[640, 360, 500_000, 20], [1920, 1080, 3_000_000, 30]] },
};
function showData() {
  const s = SIZES[$('size').value], bps = s.bps + s.layers.reduce((a, l) => a + l[2], 0) + 50_000;
  $('data').textContent = `上りは最大で約 ${(bps / 1e6).toFixed(1)} Mbps、10 分で約 ${(bps * 600 / 8e9).toFixed(1)} GB`;
}
$('size').onchange = showData; showData();

async function keepAwake() { try { lock = await navigator.wakeLock?.request('screen'); } catch { /* 使えない機種では何もしない */ } }

// 一時停止と再開が重なっても、最後に押したほうで終わるように順番に行う
function setPaused(on, reason) {
  paused = on;
  $('pause').textContent = on ? '再開' : '一時停止';
  show(on ? `一時停止中${reason ? `（${reason}）` : ''}` : '送信中');
  chain = chain.then(async () => {
    if (on) await Promise.all([video?.mute(), audio?.mute()]);
    else { await Promise.all([video?.unmute(), audio?.unmute()]); await keepAwake(); }
    send({ t: 'state', paused, reason: reason || '' });
  }).catch((e) => { $('err').textContent = '切り替えに失敗しました：' + e.message; });
}

async function stats() {
  if (!video?.sender || room.state !== 'connected') return;
  const s = await video.sender.getStats(), r = { t: 'up', codec: '', enc: '', layers: {}, limit: '', rtt: null, route: '' }, now = performance.now();
  const all = [...s.values()];
  for (const x of all) {
    if (x.type === 'outbound-rtp' && x.kind === 'video') {
      const k = x.rid || 'f', p = prev[k];
      if (p) r.layers[k] = { kbps: Math.round((x.bytesSent - p.b) * 8 / (now - p.t)), h: x.frameHeight || 0, fps: Math.round(x.framesPerSecond || 0) };
      prev[k] = { b: x.bytesSent, t: now };
      r.codec = (s.get(x.codecId)?.mimeType || '').replace('video/', '') || r.codec; r.enc = x.encoderImplementation || r.enc;
      if (x.qualityLimitationReason && x.qualityLimitationReason !== 'none') r.limit = x.qualityLimitationReason;
    }
  }
  const tr = all.find((x) => x.type === 'transport' && x.selectedCandidatePairId);
  const pair = tr ? s.get(tr.selectedCandidatePairId) : all.find((x) => x.type === 'candidate-pair' && x.nominated && x.state === 'succeeded');
  if (pair) {
    r.rtt = pair.currentRoundTripTime != null ? Math.round(pair.currentRoundTripTime * 1000) : null;
    const c = s.get(pair.localCandidateId); if (c) r.route = `${c.candidateType}/${c.relayProtocol || c.protocol}`;
  }
  const cam = video.mediaStreamTrack.getSettings(); r.cam = `${cam.width}x${cam.height}`;
  $('info').textContent = `操作者 ${room.remoteParticipants.size} 人　カメラ ${r.cam}　送信 ${Object.values(r.layers).map((l) => `${l.h}:${l.kbps}kbps`).join(' / ')}　${r.limit ? '制限：' + r.limit : ''}`;
  send(r);
}

function onData(payload, from) {
  const who = from?.identity; if (!who) return;
  let m; try { m = JSON.parse(dec.decode(payload)); } catch { return; }
  if (m.t === 'ping') return send({ t: 'pong', id: m.id }, who);
  if (m.t === 'cmd') {
    send({ t: 'ack', id: m.id }, who);
    if (paused) return send({ t: 'reply', id: m.id, text: '一時停止中' }, who);
    // 同じ内容の指示は 1 つの「まとめ」にする
    const text = String(m.text).slice(0, 100), b = queue.find((x) => x.text === text);
    if (b) b.from.push({ who, id: m.id }); else queue.push({ text, from: [{ who, id: m.id }] });
    showQueue(!b && queue.length === 1);
  }
}
function showQueue(speak) {
  const b = queue[0], people = b ? new Set(b.from.map((f) => f.who)).size : 0;
  $('msg').textContent = b ? `${b.text}${people > 1 ? `（${people} 人）` : ''}${queue.length > 1 ? `　ほか ${queue.length - 1} 件` : ''}` : '指示を待っています';
  $('ok').disabled = $('ng').disabled = !b;
  if (b && speak) try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(b.text); u.lang = 'ja-JP'; speechSynthesis.speak(u); } catch { /* 読み上げなしでも表示は残る */ }
}
// 返事は、まとめに入った全員に届ける
function reply(text) { for (const f of queue.shift()?.from || []) send({ t: 'reply', id: f.id, text }, f.who); showQueue(true); }

async function start() {
  $('start').disabled = true; $('err').textContent = '';
  try {
    if (!params.get('token')) throw new Error('リンクが正しくありません。PC で作り直してください。');
    const size = SIZES[$('size').value];
    video = await L.createLocalVideoTrack({ facingMode: 'environment', resolution: { width: size.w, height: size.h, frameRate: 30 } });
    audio = await L.createLocalAudioTrack({ echoCancellation: true, noiseSuppression: true });
    room = new L.Room({ dynacast: !$('all').checked, adaptiveStream: false });
    room.on(L.RoomEvent.DataReceived, onData)
      .on(L.RoomEvent.Reconnecting, () => show('接続が切れました。つなぎ直しています'))
      .on(L.RoomEvent.Reconnected, () => { show(paused ? '一時停止中' : '送信中'); send({ t: 'state', paused, reason: '' }); })
      .on(L.RoomEvent.ParticipantConnected, () => send({ t: 'state', paused, reason: '' }))
      .on(L.RoomEvent.Disconnected, () => { clearInterval(timer); video?.stop(); audio?.stop(); lock?.release?.(); show('終了しました。もう一度使うには、PC でリンクを作り直してください'); })
      .on(L.RoomEvent.TrackSubscribed, (t) => { if (t.kind === 'audio') document.body.append(t.attach()); });
    await room.connect(params.get('url'), params.get('token'));
    video.attach($('v')); $('setup').hidden = true; $('live').hidden = false;
    await room.localParticipant.publishTrack(video, {
      simulcast: size.layers.length > 0, videoCodec: $('codec').value, backupCodec: false,
      videoEncoding: { maxBitrate: size.bps, maxFramerate: 30 },
      videoSimulcastLayers: size.layers.map((l) => new L.VideoPreset(...l)),
    });
    await room.localParticipant.publishTrack(audio);
    await room.startAudio(); await keepAwake(); show('送信中');
    timer = setInterval(() => stats().catch(() => {}), 1000);
    if (document.hidden) setPaused(true, '画面が見えなくなりました');
  } catch (e) { video?.stop(); audio?.stop(); room?.disconnect(); $('setup').hidden = false; $('live').hidden = true; $('start').disabled = false; $('err').textContent = '開始できません：' + e.message; }
}
$('start').onclick = start;
$('ok').onclick = () => reply('了解'); $('ng').onclick = () => reply('できない');
$('pause').onclick = () => setPaused(!paused);
$('end').onclick = () => { video?.stop(); audio?.stop(); room.disconnect(); };
document.addEventListener('visibilitychange', () => { if (document.hidden && room?.state === 'connected' && !paused) setPaused(true, '画面が見えなくなりました'); });
