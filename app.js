{
const $ = s => document.querySelector(s);
const mem = {};
const S = {
  get(k, d) { try { const v = localStorage.getItem('jk_' + k); if (v != null) return JSON.parse(v); } catch (e) {} return k in mem ? mem[k] : d; },
  set(k, v) { mem[k] = v; try { localStorage.setItem('jk_' + k, JSON.stringify(v)); } catch (e) {} }
};
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const cfg = Object.assign({ name: '', waitReal: true, speed: 'normal' }, S.get('cfg', {}));
const saveCfg = () => S.set('cfg', cfg);
const nm = t => String(t).replace(/\{name\}/g, cfg.name || 'em');
const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
let AV = '';
function setAV() {
  const img = S.get('avimg', '');
  AV = /^data:image\/(jpeg|png|webp);base64,/.test(img) ? `<img src="${img}" alt="JK" style="width:100%;height:100%;object-fit:cover;display:block">` : ART.avatar();
  document.querySelectorAll('[data-av]').forEach(e => e.innerHTML = AV);
}
setAV();
function pickAvatar(file, done) {
  if (!file || !/^image\//.test(file.type)) return;
  const url = URL.createObjectURL(file), im = new Image();
  im.onload = () => {
    const c = document.createElement('canvas'), z = 256, s = Math.min(im.width, im.height);
    c.width = c.height = z;
    c.getContext('2d').drawImage(im, (im.width - s) / 2, (im.height - s) / 2, s, s, 0, 0, z, z);
    URL.revokeObjectURL(url);
    S.set('avimg', c.toDataURL('image/jpeg', .85)); setAV(); done && done();
  };
  im.src = url;
}

/* ---------- Màn hình ---------- */
let runId = 0;
function show(id) {
  document.querySelectorAll('.scr').forEach(s => s.classList.toggle('on', s.id === id));
  if (id === 'home') { runId++; renderHome(); }
}
document.querySelectorAll('[data-back]').forEach(b => b.onclick = () => show('home'));

/* ---------- Lịch trình hư cấu theo giờ Seoul ---------- */
function seoul() {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Seoul', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, x.value]));
  return { wd: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), h: +p.hour + +p.minute / 60, hm: p.hour + ':' + p.minute };
}
const AFT = [null, 'Thu âm bài mới ở studio tầng 5 công ty', 'Quay show giải trí ở Ilsan', 'Chụp ảnh tạp chí ở Seongsu', 'Luyện thanh với thầy và họp concept album', 'Phát sóng Music Wave, chờ kết quả, quay fancam', 'Fansign ở Yeouido'];
function plan(wd) {
  if (wd === 0) return [[0, 3, 'Thức khuya chơi game với Ryu hyung'], [3, 11, 'Ngủ nướng ngày nghỉ'], [11, 13, 'Ăn brunch, giặt đồ ở kí túc xá'], [13, 16, 'Đi gym và tập boxing'], [16, 19, 'Rảnh: vẽ vời, xem phim'], [19, 22, 'Họp lịch trình tuần mới'], [22, 24, 'Nằm trên giường nhắn tin']];
  const b = [[0, 2, 'Ở lại phòng thu viết lời, ăn mì gói'], [2, 8.5, 'Đang ngủ']];
  if (wd === 5) b.push([8.5, 13, 'Ghi hình sân khấu Music Wave: tổng duyệt, trang điểm']);
  else b.push([8.5, 10, 'Tập gym với PT'], [10, 13, 'Tập nhảy ở phòng tập']);
  b.push([13, 14, 'Ăn trưa với các anh'], [14, 18, AFT[wd]], [18, 19, 'Ăn tối trên xe di chuyển'], [19, 22, 'Tập nhảy nhóm cho comeback'], [22, 24, 'Về kí túc xá, tắm rửa, nằm nhắn tin']);
  return b;
}
const fmtH = h => String(Math.floor(h)).padStart(2, '0') + ':' + String(Math.round(h % 1 * 60)).padStart(2, '0');
function nowDoing() { const s = seoul(); const p = plan(s.wd); return (p.find(x => s.h >= x[0] && s.h < x[1]) || p[0])[2]; }
function statusText() {
  const s = seoul(); const p = plan(s.wd);
  const vn = new Intl.DateTimeFormat('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', weekday: 'long', hour: '2-digit', minute: '2-digit' }).format(new Date());
  return `Giờ Việt Nam của em: ${vn}. Giờ Seoul của JK: ${s.hm}.\nJK đang: ${nowDoing()}.\nLịch hôm nay của JK (giờ Seoul): ${p.map(x => fmtH(x[0]) + '-' + fmtH(x[1]) + ' ' + x[2]).join('; ')}.`;
}

/* ---------- Kịch bản ---------- */
function parse(src, G) {
  return src.split('\n').map(l => l.trim()).filter(Boolean).map(l => {
    const cond = []; let m;
    while ((m = l.match(/^(?:(>=|<)?(\d+|G)|([@!])([a-z]\w*))\|\s*/))) { if (m[3]) cond.push({ t: m[3], v: m[4] }); else { const v = m[2] === 'G' ? G : +m[2]; cond.push(m[1] ? { t: m[1], v } : { t: 'c', v }); } l = l.slice(m[0].length); }
    const o = { cond };
    if (l[0] === '#') { o.k = 'time'; o.t = l.slice(1).trim(); }
    else if (l[0] === '?') { o.k = 'choice'; o.opts = l.slice(1).split(' / ').map(s => { const x = s.trim().match(/^(.*?)\{([+-]?\d+)((?:\s+@\w+)*)\}$/); return x ? { t: x[1].trim(), w: +x[2], f: x[3].split('@').map(z => z.trim()).filter(Boolean) } : { t: s.trim(), w: 0, f: [] }; }); }
    else {
      const x = l.match(/^([JMPVNS]):\s*(.*)$/) || [0, 'N', l];
      o.k = { J: 'jk', M: 'me', P: 'photo', V: 'voice', N: 'narr', S: 'song' }[x[1]];
      let body = x[2];
      if (o.k === 'photo' || o.k === 'voice' || o.k === 'song') { const parts = body.split(' | '); o.a = parts.shift().trim(); if (o.k === 'song') o.ar = (parts.shift() || '').trim(); body = parts.join(' | '); }
      const tr = body.split(' || '); o.t = tr[0].trim(); if (tr[1]) o.v = tr[1].trim();
    }
    return o;
  });
}
const SDATA = window.SDATA || {};
const cache = {};
function maxAff(story) { let m = 0; story.days.forEach(d => d.s.split('\n').forEach(l => { l = l.trim(); if (/^\?/.test(l)) { const w = [...l.matchAll(/\{([+-]?\d+)[^}]*\}/g)].map(x => +x[1]); if (w.length) m += Math.max(...w); } })); return m; }
function story(id) {
  if (!cache[id]) { const d = SDATA[id]; const G = d.goodEnding || Math.round(maxAff(d) * .8); cache[id] = { id, title: d.title, G, days: d.days.map(x => ({ t: x.t, L: parse(x.s, G) })) }; }
  return cache[id];
}
const skey = id => id === 'khach-11-gio' ? 's1v3' : 'st_' + id;
let curId = SDATA[S.get('cur', '')] ? S.get('cur', '') : 'khach-11-gio';
let DAYS = story(curId).days;
const ND = () => DAYS.length;
const pass = (o, st) => o.cond.every(c => c.t === 'c' ? st.choice === c.v : c.t === '@' ? !!(st.flags || {})[c.v] : c.t === '!' ? !(st.flags || {})[c.v] : c.t === '>=' ? st.aff >= c.v : st.aff < c.v);
const fresh = () => ({ day: 1, i: 0, choice: 0, aff: 0, flags: {}, log: [{ k: 'day', t: 'Ngày 1 · ' + DAYS[0].t }], done: false, doneDate: null, finished: false });
let st = S.get(skey(curId), null) || fresh();
const saveSt = () => S.set(skey(curId), st);
function useStory(id) { if (id === curId) return; runId++; curId = id; S.set('cur', id); DAYS = story(id).days; st = S.get(skey(id), null) || fresh(); }
const canNext = () => st.done && !st.finished && (!cfg.waitReal || st.doneDate !== today());

function firstLine(d) { const x = DAYS[d - 1].L.find(o => o.k === 'jk' && !o.cond.length); return x ? nm(x.v || x.t) : ''; }

const songUrl = (a, ar) => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(a + ' ' + (ar || '') + ' official');
function render(e) {
  const t = esc(nm(e.t || '')) + (e.v ? `<span class="tr">(${esc(nm(e.v))})</span>` : '');
  switch (e.k) {
    case 'jk': return `<div class="row jk"><div class="av">${AV}</div><div class="b">${t}</div></div>`;
    case 'me': return `<div class="row me"><div class="b">${t}</div></div>`;
    case 'photo': return `<div class="row jk"><div class="av">${AV}</div><figure class="ph">${ART.scene(e.a)}${t ? `<figcaption>${t}</figcaption>` : ''}</figure></div>`;
    case 'voice': { let bars = ''; for (let i = 0; i < 26; i++) bars += `<i style="height:${30 + Math.abs(Math.sin(i * 1.7)) * 70}%"></i>`; return `<div class="row jk"><div class="av">${AV}</div><div class="voice"><div class="wave"><span>▶ ${esc(e.a)}</span>${bars}</div>${t ? `<p>${t}</p>` : ''}</div></div>`; }
    case 'song': return `<div class="row jk"><div class="av">${AV}</div><div class="songw">${e.t ? `<div class="b">${t}</div>` : ''}<a class="song" href="${songUrl(e.a, e.ar)}" target="_blank" rel="noopener"><span class="disc">♪</span><span><b>${esc(e.a)}</b><small>${esc(e.ar || '')} · Mở trên YouTube</small></span></a></div></div>`;
    case 'narr': return `<div class="narr">${t}</div>`;
    case 'time': return `<div class="time">${t}</div>`;
    case 'day': return `<div class="day">${t}</div>`;
    default: return `<div class="sys">${t}</div>`;
  }
}

let skip = null;
const speed = () => cfg.speed === 'fast' ? .35 : 1;
const wait = ms => new Promise(r => { const tm = setTimeout(() => { skip = null; r(); }, ms * speed()); skip = () => { clearTimeout(tm); skip = null; r(); }; });
$('#cBody').addEventListener('click', () => skip && skip());
$('#aBody').addEventListener('click', () => skip && skip());

function add(body, e) { body.insertAdjacentHTML('beforeend', render(e)); body.scrollTop = body.scrollHeight; }
function typing(body, sub, on) {
  body.querySelector('.tp')?.remove();
  sub.classList.toggle('typing', on);
  if (on) { body.insertAdjacentHTML('beforeend', `<div class="row jk tp"><div class="av">${AV}</div><div class="b dots"><i></i><i></i><i></i></div></div>`); body.scrollTop = body.scrollHeight; }
}

function openStory(id) {
  if (id) useStory(id);
  if (canNext()) startDay(st.day + 1);
  show('chat');
  const body = $('#cBody');
  body.innerHTML = st.log.map(render).join('');
  body.scrollTop = body.scrollHeight;
  setHeader();
  run();
}
function setHeader() { $('#cSub').textContent = `Ngày ${st.day}/${ND()} · ${DAYS[st.day - 1].t}`; $('#aff').textContent = '♥ ' + st.aff; }
function startDay(d) { st.day = d; st.i = 0; st.choice = 0; st.done = false; st.log.push({ k: 'day', t: `Ngày ${d} · ${DAYS[d - 1].t}` }); saveSt(); }

async function run() {
  const my = ++runId, body = $('#cBody'), ft = $('#cFt'), sub = $('#cSub');
  ft.innerHTML = '';
  const L = DAYS[st.day - 1].L;
  while (!st.done && st.i < L.length) {
    const o = L[st.i];
    if (!pass(o, st)) { st.i++; continue; }
    if (o.k === 'choice') {
      const idx = await new Promise(res => {
        ft.innerHTML = `<div class="choices">${o.opts.map((c, j) => `<button data-j="${j}">${esc(nm(c.t))}</button>`).join('')}</div>`;
        ft.querySelectorAll('button').forEach(b => b.onclick = () => res(+b.dataset.j));
      });
      if (my !== runId) return;
      ft.innerHTML = '';
      const c = o.opts[idx], e = { k: 'me', t: c.t };
      st.log.push(e); add(body, e); st.choice = idx + 1; st.aff += c.w; if (c.f && c.f.length) { st.flags = Object.assign({}, st.flags); c.f.forEach(f => st.flags[f] = 1); } st.i++; saveSt(); setHeader();
      await wait(500); if (my !== runId) return;
      continue;
    }
    const e = { k: o.k, t: o.t }; if (o.a) e.a = o.a; if (o.v) e.v = o.v; if (o.ar) e.ar = o.ar;
    if (o.k === 'jk' || o.k === 'photo' || o.k === 'voice' || o.k === 'song') {
      typing(body, sub, true); sub.textContent = o.k === 'song' ? 'đang gửi bài hát...' : o.k === 'photo' ? 'đang gửi ảnh...' : o.k === 'voice' ? 'đang ghi âm...' : 'đang nhập...';
      await wait(Math.min(450 + nm(o.t).length * 28, 2400) + (o.k === 'jk' ? 0 : 600));
      if (my !== runId) return;
      typing(body, sub, false); setHeader();
    } else await wait(o.k === 'me' ? 650 : o.k === 'time' ? 400 : 900);
    if (my !== runId) return;
    st.log.push(e); add(body, e); st.i++; saveSt();
  }
  if (!st.done) { st.done = true; st.doneDate = today(); if (st.day === ND()) st.finished = true; saveSt(); }
  endCard();
}

function endCard() {
  const ft = $('#cFt');
  if (st.finished) {
    ft.innerHTML = `<div class="end"><b>Bạn đã đi hết ${ND()} ngày cùng JK</b>Độ thân thiết: ♥ ${st.aff}${st.log.some(e => e.k === 'narr' && /^KẾT THÚC ĐẸP/.test(e.t)) ? ' · Kết thúc đẹp' : ' · Thử lại để mở kết thúc đẹp'}<button class="btn g" id="again">Chơi lại từ ngày 1</button></div>`;
    $('#again').onclick = () => sheetConfirm('Chơi lại từ đầu?', 'Toàn bộ tin nhắn và điểm thân thiết của câu chuyện này sẽ bị xoá.', () => { st = fresh(); saveSt(); openStory(); });
    return;
  }
  const ready = canNext();
  ft.innerHTML = `<div class="end"><b>Hết ngày ${st.day}</b>${ready ? 'JK có tin nhắn mới cho bạn.' : 'Ngày ' + (st.day + 1) + ' sẽ mở vào 0 giờ đêm nay, như nhắn tin thật.'}
    <button class="btn p" id="nx">${ready ? 'Sang ngày ' + (st.day + 1) : 'Không đợi được, xem luôn'}</button></div>`;
  $('#nx').onclick = () => { startDay(st.day + 1); const body = $('#cBody'); add(body, st.log[st.log.length - 1]); setHeader(); run(); };
}

/* ---------- Chat AI ---------- */
let ai = S.get('ai', null) || [{ r: 'm', t: 'Em tan làm chưa? 🙈\nAnh vừa tập xong, cả người ướt nhẹp\nHôm nay ở công ty thế nào?' }];
const saveAi = () => { if (ai.length > 500) ai = ai.slice(-500); S.set('ai', ai); };
/* Trí nhớ dài hạn của JK: chỉ lưu trên máy này */
let jkMem = S.get('mem', []);
const saveMem = () => { jkMem = jkMem.slice(-60); S.set('mem', jkMem); };
const MEM_RE = /\[(?:NHỚ|NHO|MEM):\s*([^\]]+)\]/gi;
function takeMem(t) {
  (t.match(MEM_RE) || []).forEach(x => {
    const f = x.replace(MEM_RE, '$1').replace(/\s+/g, ' ').trim().slice(0, 150);
    if (!f) return;
    const k = f.toLowerCase(); const i = jkMem.findIndex(m => m.toLowerCase() === k);
    if (i >= 0) jkMem.splice(i, 1);
    jkMem.push(f);
  });
  saveMem();
  return t.replace(MEM_RE, '').split('\n').map(l => l.trim()).filter(Boolean).join('\n');
}
const splitMsg = t => t.split(/\n+/).map(s => s.trim()).filter(Boolean);
function aiEntries(m) {
  if (m.hidden) return [];
  if (m.r === 'u') return [{ k: 'me', t: m.t }];
  return splitMsg(m.t).map(s => {
    const p = s.match(/^\[(?:ẢNH|ANH|IMG):\s*([a-z0-9]+)\]\s*(.*)$/i);
    if (p) return { k: 'photo', a: p[1].toLowerCase(), t: p[2] };
    const n = s.match(/^\[(?:NHẠC|NHAC|SONG):\s*([^\]|]+?)\s*(?:[|-]\s*([^\]]+?))?\s*\]\s*(.*)$/i);
    if (n) return { k: 'song', a: n[1], ar: n[2] || '', t: n[3] };
    return { k: 'jk', t: s.replace(/\[(?:ẢNH|ANH|IMG|NHẠC|NHAC|SONG):[^\]]*\]/gi, '') };
  }).filter(e => e.k !== 'jk' || e.t.trim());
}
function openAI() {
  show('ai'); runId++;
  const body = $('#aBody');
  body.innerHTML = `<div class="sys">Đây là chế độ nhắn tự do. JK là nhân vật hư cấu, câu trả lời do AI viết.</div>` + ai.flatMap(aiEntries).map(render).join('');
  body.scrollTop = body.scrollHeight;
  $('#aSub').textContent = 'Seoul ' + seoul().hm + ' · ' + nowDoing();
  const chips = ['Anh đang làm gì đó?', 'Hôm nay em phải tăng ca', 'Sếp mắng em', 'Gửi ảnh cho em đi', 'Trăng đẹp không?'];
  $('#chips').innerHTML = chips.map(c => `<button type="button">${esc(c)}</button>`).join('');
  $('#chips').querySelectorAll('button').forEach(b => b.onclick = () => send(b.textContent));
  const last = ai[ai.length - 1];
  if (AI_URL && ai.length > 1 && last.ts && Date.now() - last.ts > 3 * 36e5) send('(Em vừa mở app sau một lúc lâu. Hãy chủ động nhắn hỏi thăm em và kể anh đang làm gì theo lịch trình.)', true);
}
let busy = false;
async function send(text, hidden) {
  text = text.trim(); if (!text || busy) return;
  const body = $('#aBody'), sub = $('#aSub');
  const m = { r: 'u', t: text, ts: Date.now() }; if (hidden) m.hidden = true;
  ai.push(m); saveAi(); if (!hidden) add(body, { k: 'me', t: text });
  if (!AI_URL) { add(body, { k: 'sys', t: 'Chat AI chưa được cài máy chủ. Làm theo file HUONG-DAN.md rồi dán địa chỉ Worker vào config.js nhé.' }); return; }
  busy = true; const my = runId;
  typing(body, sub, true); sub.textContent = 'đang nhập...';
  try {
    const r = await fetch(AI_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: cfg.name || 'em', status: statusText(), memory: jkMem.slice(-40), messages: ai.slice(-20).map(x => ({ r: x.r, t: x.t })) }) });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(d.error || ('Lỗi ' + r.status));
    let rt = takeMem(String(d.text || '...'));
    const recentSong = ai.slice(-30).some(x => x.r === 'm' && /\[(?:NHẠC|NHAC|SONG):/i.test(x.t));
    if (recentSong) rt = rt.split('\n').filter(l => !/\[(?:NHẠC|NHAC|SONG):/i.test(l)).join('\n');
    const reply = { r: 'm', t: rt || '...', ts: Date.now() }; ai.push(reply); saveAi();
    const es = aiEntries(reply);
    for (let i = 0; i < es.length; i++) {
      if (i) { typing(body, sub, true); await wait(Math.min(250 + es[i].t.length * 10, 1000)); }
      if (my !== runId) break;
      typing(body, sub, false); add(body, es[i]);
    }
  } catch (err) {
    typing(body, sub, false);
    add(body, { k: 'sys', t: 'Không kết nối được JK: ' + (err.message === 'Failed to fetch' ? 'mạng lỗi hoặc trang này chưa được phép gọi máy chủ AI (bản xem thử trong Claude không gọi được).' : err.message) });
  }
  busy = false; sub.classList.remove('typing'); sub.textContent = 'Seoul ' + seoul().hm + ' · ' + nowDoing();
}
$('#aForm').onsubmit = e => { e.preventDefault(); const v = $('#aIn').value; $('#aIn').value = ''; send(v); };

/* ---------- Sheet ---------- */
const sheet = $('#sheet');
function openSheet(html) { $('#sheetIn').innerHTML = html; sheet.classList.add('on'); }
function closeSheet() { sheet.classList.remove('on'); }
sheet.addEventListener('click', e => { if (e.target === sheet) closeSheet(); });
function sheetConfirm(title, text, yes) {
  openSheet(`<h3>${esc(title)}</h3><p>${esc(text)}</p><div class="row2"><button class="btn g" id="no">Thôi</button><button class="btn p" id="yes">Đồng ý</button></div>`);
  $('#no').onclick = closeSheet; $('#yes').onclick = () => { closeSheet(); yes(); };
}
function askName(first) {
  openSheet(`<h3>${first ? 'Chào bạn!' : 'Tên của bạn'}</h3><p>JK nên gọi bạn là gì?</p><input type="text" id="nm" maxlength="20" placeholder="Ví dụ: Linh" value="${esc(cfg.name)}"><div class="row2"><button class="btn p" id="ok">${first ? 'Bắt đầu' : 'Lưu'}</button></div><p class="note">JK là nhân vật hư cấu. Mọi tiến độ chỉ lưu trên máy của bạn.</p>`);
  $('#ok').onclick = () => { cfg.name = $('#nm').value.trim().slice(0, 20); saveCfg(); closeSheet(); renderHome(); };
}
function openSettings() {
  openSheet(`<h3>Cài đặt</h3>
    <label for="nm">JK gọi bạn là</label><input type="text" id="nm" maxlength="20" value="${esc(cfg.name)}" placeholder="Tên của bạn">
    <label for="sp">Tốc độ nhắn tin</label><select id="sp"><option value="normal">Như thật</option><option value="fast">Nhanh</option></select>
    <label>Avatar của JK</label><div class="row2" style="margin-top:0;align-items:center"><div class="av" style="flex:none;width:56px;height:56px">${AV}</div><label class="btn g" style="margin:0;display:grid;place-items:center;color:var(--ink)">Đổi avatar<input type="file" id="avf" accept="image/*" hidden></label><button class="btn g" id="avd">Về mặc định</button></div>
    <p class="note">Ảnh bạn chọn chỉ lưu trên máy này, không tải lên đâu cả và bạn bè sẽ không thấy.</p>
    <div class="sw"><span>Mỗi ngày thật mở một ngày truyện</span><input type="checkbox" id="wr" ${cfg.waitReal ? 'checked' : ''}></div>
    <div class="row2"><button class="btn g" id="rs">Chơi lại truyện đang chơi</button><button class="btn g" id="ra">Xoá chat AI</button></div>
    <div class="row2"><button class="btn g" id="mm">JK nhớ gì về bạn (${jkMem.length})</button></div>
    <div class="row2"><button class="btn p" id="sv">Lưu</button></div>
    <p class="note">Mẹo: chạm vào khung chat để tin nhắn hiện nhanh hơn.</p>`);
  $('#sp').value = cfg.speed;
  $('#avf').onchange = e => pickAvatar(e.target.files[0], openSettings);
  $('#avd').onclick = () => { S.set('avimg', ''); setAV(); openSettings(); };
  $('#sv').onclick = () => { cfg.name = $('#nm').value.trim().slice(0, 20); cfg.speed = $('#sp').value; cfg.waitReal = $('#wr').checked; saveCfg(); closeSheet(); renderHome(); };
  $('#rs').onclick = () => sheetConfirm('Chơi lại "' + story(curId).title + '"?', 'Toàn bộ tin nhắn và điểm thân thiết của câu chuyện này sẽ bị xoá.', () => { st = fresh(); saveSt(); renderHome(); });
  $('#ra').onclick = () => sheetConfirm('Xoá chat AI?', 'Toàn bộ tin nhắn tự do với JK sẽ bị xoá. Những điều JK nhớ về bạn vẫn được giữ.', () => { ai = ai.slice(0, 0); ai.push({ r: 'm', t: 'Mình bắt đầu lại nhé 🙈\nEm đang làm gì đó?' }); saveAi(); });
  $('#mm').onclick = openMemory;
}
function openMemory() {
  openSheet(`<h3>JK nhớ gì về bạn</h3>
    <p class="note">Khi bạn kể chuyện quan trọng trong chat AI (tên, sở thích, chuyện công ty...), JK tự ghi nhớ ở đây. Chỉ lưu trên máy này, bạn bè không thấy.</p>
    ${jkMem.length ? '<ul class="mem">' + jkMem.map((m, i) => `<li><span>${esc(m)}</span><button type="button" data-i="${i}" aria-label="Xoá">✕</button></li>`).join('') + '</ul>' : '<p class="note">Chưa có gì. Nhắn với JK vài câu về bạn nhé.</p>'}
    <label for="mAdd">Tự thêm một điều</label><input type="text" id="mAdd" maxlength="150" placeholder="Ví dụ: Em làm kế toán, sếp tên Park">
    <div class="row2"><button class="btn g" id="mAddB">Thêm</button>${jkMem.length ? '<button class="btn g" id="mClr">Xoá hết</button>' : ''}</div>
    <div class="row2"><button class="btn p" id="mBack">Xong</button></div>`);
  $('#sheetIn').querySelectorAll('.mem button').forEach(b => b.onclick = () => { jkMem.splice(+b.dataset.i, 1); saveMem(); openMemory(); });
  $('#mAddB').onclick = () => { const v = $('#mAdd').value.trim(); if (v) { takeMem('[NHỚ: ' + v.replace(/[\[\]]/g, '') + ']'); openMemory(); } };
  if ($('#mClr')) $('#mClr').onclick = () => sheetConfirm('Xoá hết trí nhớ?', 'JK sẽ quên hết những điều đã nhớ về bạn.', () => { jkMem = []; saveMem(); });
  $('#mBack').onclick = openSettings;
}
function openProfile() {
  openSheet(`<div class="prof"><div class="av">${AV}</div><div><h3>JK</h3><span class="tag">nhân vật hư cấu</span></div></div>
    <dl><dt>Nhóm</dt><dd>Nhóm nhạc nam B (비), 5 thành viên</dd><dt>Vị trí</dt><dd>Em út, hát chính</dd><dt>Sinh nhật</dt><dd>14/3 (White Day)</dd><dt>Quê</dt><dd>Incheon</dd><dt>Thích</dt><dd>Gym, boxing, vẽ nguệch ngoạc, americano đá, bánh mì mật ong</dd><dt>Ghét</dt><dd>Dưa leo, dậy sớm (nhưng vẫn dậy)</dd><dt>Các anh</dt><dd>Haneul (trưởng nhóm), Dowon, Seojin, Ryu</dd><dt>Bây giờ</dt><dd>${esc(nowDoing())} (Seoul ${seoul().hm})</dd></dl>
    <p class="note">JK và nhóm B là nhân vật hư cấu, không đại diện cho bất kì người thật hay nhóm nhạc có thật nào.</p>`);
}
function openSyn(s) {
  openSheet(`<span class="tag">Kịch bản ${s.n} · ${s.days} ngày</span><h3 style="margin-top:8px">${esc(s.title)}</h3><p><b>JK trong vai:</b> ${esc(s.role)}</p><p>${esc(s.syn)}</p>${SDATA[s.id] ? '<button class="btn p" id="pl">' + (S.get(skey(s.id), null) ? 'Chơi tiếp' : 'Chơi ngay') + '</button>' : '<p class="note">Sắp ra mắt.</p>'}`);
  if (SDATA[s.id]) $('#pl').onclick = () => { closeSheet(); openStory(s.id); };
}

/* ---------- Trang chủ ---------- */
function renderHome() {
  const d = new Date();
  $('#clock').textContent = d.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit', hour12: false });
  $('#date').textContent = d.toLocaleDateString('vi-VN', { weekday: 'long', day: 'numeric', month: 'long' });
  let n;
  if (st.finished) n = 'Trăng đẹp không? 🌙';
  else if (!st.done) n = st.log.length <= 1 ? firstLine(st.day) : 'Đang đợi em trả lời...';
  else if (canNext()) n = firstLine(st.day + 1);
  else n = 'Ngủ ngon nhé. Mai anh nhắn 🌙';
  $('#nText').textContent = n;
  $('#nTime').textContent = st.finished ? 'đã xong' : story(curId).title + ' · ' + 'Ngày ' + (canNext() ? st.day + 1 : st.day);
  $('#aiStatus').textContent = 'Seoul ' + seoul().hm + ': ' + nowDoing();
  $('#list').innerHTML = STORIES.map(s => {
    const ok = !!SDATA[s.id], x = ok ? (s.id === curId ? st : S.get(skey(s.id), null)) : null, n = ok ? SDATA[s.id].days.length : s.days;
    const pr = x ? Math.round((x.finished ? n : x.day - (x.done ? 0 : 1)) / n * 100) : 0;
    const tag = !ok ? 'Sắp ra mắt' : x ? (x.finished ? 'Đã hoàn thành' : 'Đang chơi · ngày ' + x.day + '/' + n) : n + ' ngày · Chơi ngay';
    return `<button class="st ${x ? 'play' : ''}" data-id="${s.id}"><span class="num">${s.n}</span><span><b>${esc(s.title)}</b><small>${esc(s.role)}</small><span class="tag">${tag}</span>${x ? `<span class="bar"><i style="width:${pr}%"></i></span>` : ''}</span></button>`;
  }).join('');
  $('#list').querySelectorAll('.st').forEach(b => b.onclick = () => openSyn(STORIES.find(s => s.id === b.dataset.id)));
}
$('#notif').onclick = () => openStory();
$('#goAI').onclick = openAI;
$('#goProf').onclick = openProfile;
$('#goSet').onclick = openSettings;
setInterval(() => { if ($('#home').classList.contains('on')) renderHome(); }, 30000);
renderHome();
if (!cfg.name) askName(true);
}
