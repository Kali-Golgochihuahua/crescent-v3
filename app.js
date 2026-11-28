const mem = {};
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return k in mem ? mem[k] : d; } },
  set(k, v) { mem[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};

const defState = {
  area:"north", attr:"all", memos:{}, pins:{}, mastered:{}, blu:{},
  chests:{}, silver:0, bronze:0, customMacros:[],
  buffEnd:0, buffRem:1800, buffWarned:false,
  mirageEnd:0, mirageRem:3600, mirageDone:false
};
let state = Object.assign({}, defState, store.get("crescent_v3", {}));
const save = () => store.set("crescent_v3", state);
const $ = id => document.getElementById(id);
const esc = s => String(s || "").replace(/[&<>"']/g, m => ({ "&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;" }[m]));
const fmt = s => `${String(Math.floor(Math.max(0, s) / 60)).padStart(2, "0")}:${String(Math.max(0, s) % 60).padStart(2, "0")}`;

function toast(msg) {
  const el = $("toast"); el.textContent = msg; el.classList.add("show");
  clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("show"), 1800);
}

function beep(freqs = [880, 1174]) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    freqs.forEach((f, i) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.value = f; g.gain.value = 0.08; o.connect(g); g.connect(ctx.destination);
      o.start(ctx.currentTime + i * 0.16); o.stop(ctx.currentTime + i * 0.16 + 0.14);
    });
  } catch {}
}

// === タブ・エリア切替 ===
function switchTab(id, btn) {
  document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
  $("tab-" + id).classList.add("active");
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active"); window.scrollTo(0, 0);
}

function switchGrowthSub(id, btn) {
  document.querySelectorAll(".sub-panel").forEach(p => p.classList.remove("active"));
  $("sub-" + id).classList.add("active");
  document.querySelectorAll(".seg-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
}

function setArea(a) {
  state.area = a;
  if (a === "south" && !["all", "pin"].includes(state.attr)) state.attr = "all";
  save();
  $("btnSouth").classList.toggle("active", a === "south");
  $("btnNorth").classList.toggle("active", a === "north");
  document.querySelectorAll("#ceFilters .attr-only").forEach(el => el.style.display = a === "north" ? "" : "none");
  document.querySelectorAll("#ceFilters .chip").forEach(c => c.classList.toggle("active", c.dataset.f === state.attr));
  renderCE();
}

function setAttrFilter(f, btn) {
  state.attr = f; save();
  document.querySelectorAll("#ceFilters .chip").forEach(c => c.classList.remove("active"));
  btn.classList.add("active"); renderCE();
}

// === CEカンペ ===
function togglePin(id, e) {
  e.stopPropagation();
  state.pins[id] = !state.pins[id];
  save(); renderCE();
  toast(state.pins[id] ? "📌 上部に固定しました" : "固定を解除しました");
}

function renderCE() {
  const q = $("ceSearch").value.trim().toLowerCase();
  const cls = { 炎:"b-fire", 氷:"b-ice", 風:"b-wind", 雷:"b-thunder" };
  const ico = { 炎:"🔥", 氷:"❄️", 風:"🌪️", 雷:"⚡" };
  const list = CE_DATA[state.area].filter(c => {
    if (state.attr === "pin" && !state.pins[c.id]) return false;
    if (state.area === "north" && !["all", "pin"].includes(state.attr) && c.attr !== state.attr) return false;
    return !q || (c.name + c.trigger + c.drop + (state.memos[c.id] || "")).toLowerCase().includes(q);
  }).sort((a, b) => (state.pins[b.id] ? 1 : 0) - (state.pins[a.id] ? 1 : 0));

  $("ceList").innerHTML = list.length ? list.map(c => {
    const pinned = !!state.pins[c.id];
    const hint = c.attr && ATTR_SKILLS[c.attr] ? `<div class="skill-hint">${ATTR_SKILLS[c.attr]}</div>` : "";
    return `
    <div class="ce-card ${pinned ? "pinned" : ""}" id="ce-${c.id}">
      <div class="ce-head" onclick="document.getElementById('ce-${c.id}').classList.toggle('open')">
        <div><div class="ce-name">${esc(c.name)}</div><div class="ce-sub">湧かせ：${esc(c.trigger)}</div></div>
        <div class="badges">
          ${c.drop ? `<span class="badge b-drop">★${esc(c.drop)}</span>` : ""}
          ${c.attr ? `<span class="badge ${cls[c.attr]}">${ico[c.attr]}${c.attr}</span>` : ""}
          <button class="pin-btn" onclick="togglePin('${c.id}',event)" title="上部固定">📌</button>
        </div>
      </div>
      <div class="ce-body">
        <div class="gimmick-box">${esc(c.tip)}</div>
        ${hint}
        <input class="memo-input" placeholder="自分用メモ..." value="${esc(state.memos[c.id])}" oninput="state.memos['${c.id}']=this.value;save()" />
      </div>
    </div>`;
  }).join("") : `<div class="card muted" style="text-align:center">一致するCEがありません</div>`;
}

// === 探索・宝箱 ===
function renderChests() {
  $("silverCount").textContent = state.silver; $("bronzeCount").textContent = state.bronze;
  $("chestChecklist").innerHTML = CHEST_ROUTES.map(r => {
    const d = !!state.chests[r.id];
    return `<div class="check-row ${d ? "done" : ""}" onclick="state.chests['${r.id}']=!state.chests['${r.id}'];save();renderChests()"><span class="chk-title">${esc(r.label)}</span><div class="check-box">${d ? "✓" : ""}</div></div>`;
  }).join("");
}
function addCount(t, n) { state[t] = Math.max(0, (state[t] || 0) + n); save(); renderChests(); }
function resetChests() { state.chests = {}; state.silver = 0; state.bronze = 0; save(); renderChests(); toast("宝箱チェックをリセット"); }

// === 育成（サポジョブ・青魔・貨幣） ===
function renderJobs() {
  const cnt = JOBS.filter(j => state.mastered[j.id]).length;
  $("masterCount").textContent = cnt; $("masterTotal").textContent = JOBS.length; $("buffPercent").textContent = cnt * 2;
  $("milestoneRow").innerHTML = [5, 10, 15, 20, JOBS.length].map(m =>
    `<span class="ms-pill ${cnt >= m ? "hit" : ""}">${m === JOBS.length ? "全制覇" : `★${m}`}</span>`
  ).join("");
  $("jobGrid").innerHTML = JOBS.map(j => {
    const m = !!state.mastered[j.id];
    return `<div class="job-card ${m ? "mastered" : ""}" onclick="state.mastered['${j.id}']=!state.mastered['${j.id}'];save();renderJobs()"><div class="job-top"><span>${esc(j.name)}</span><span>${m ? "⭐" : "☆"}</span></div><div class="job-how">${esc(j.how)}</div></div>`;
  }).join("");
}

function renderBlu() {
  const cnt = BLU_SPELLS.filter(b => state.blu[b.id]).length;
  $("bluCount").textContent = cnt;
  $("bluList").innerHTML = BLU_SPELLS.map(b => {
    const d = !!state.blu[b.id];
    return `<div class="check-row ${d ? "done" : ""}" onclick="state.blu['${b.id}']=!state.blu['${b.id}'];save();renderBlu()">
      <div><div class="chk-title"><strong>${esc(b.name)}</strong> <span class="muted">(${esc(b.lv)})</span></div><div class="job-how">${esc(b.mob)}</div></div>
      <div class="check-box">${d ? "✓" : ""}</div>
    </div>`;
  }).join("");
}

function setGoal(n) { $("goalCoin").value = n; calcCoins(); }
function calcCoins() {
  const cur = Math.max(0, +$("curCoin").value || 0), goal = Math.max(0, +$("goalCoin").value || 0), rem = Math.max(0, goal - cur);
  $("coinResult").innerHTML = rem === 0
    ? `<strong style="color:var(--success)">🎉 目標達成済み！</strong>`
    : `あと <strong>${rem.toLocaleString()}</strong> 枚<br><span class="muted">CE(200枚換算)であと約 <strong>${Math.ceil(rem / 200)}回</strong></span>`;
}

// === チェーン計算＆マクロ ===
function calcChain() {
  const lv = Math.max(1, +$("myLv").value || 20), pt = +$("ptSize").value;
  const [a, b] = { 1:[2,2], 2:[3,3], 3:[4,5], 4:[4,5], 5:[6,7], 6:[6,7], 7:[7,8], 8:[7,8] }[pt];
  const txt = a === b ? `Lv.${lv + a} 以上` : `Lv.${lv + a} 〜 Lv.${lv + b}`;
  const odd = (pt > 1 && pt % 2) ? `<br><span class="gold-txt" style="font-size:12px">💡 偶数人(${pt + 1}人)の方が敵Lv据え置きで楽です</span>` : "";
  $("chainResult").innerHTML = `適正ターゲット：<strong>${txt}</strong><br><span class="muted">必要レベル差：+${a}${a !== b ? "〜" + b : ""}</span>${odd}`;
}

function renderMacros() {
  const all = [
    ...DEFAULT_MACROS.map(m => ({ ...m, custom:false })),
    ...(state.customMacros || []).map((m, i) => ({ ...m, custom:true, idx:i }))
  ];
  $("macroList").innerHTML = all.map((m, i) => `
    <div class="macro-item">
      <div style="min-width:0"><div class="muted">${esc(m.title)}</div><div class="macro-text">${esc(m.text)}</div></div>
      <div class="timer-actions">
        <button class="mini-btn primary" onclick="copyMacro(${i})">コピー</button>
        ${m.custom ? `<button class="mini-btn danger" onclick="delMacro(${m.idx})">✕</button>` : ""}
      </div>
    </div>`).join("");
  window._allMacros = all;
}
function copyMacro(i) { copyText(window._allMacros[i].text); }
function addMacro() {
  const title = $("newMacroTitle").value.trim() || "マイマクロ";
  const text = $("newMacroText").value.trim();
  if (!text) return toast("マクロ本文を入力してください");
  state.customMacros = state.customMacros || [];
  state.customMacros.push({ title, text }); save();
  $("newMacroTitle").value = ""; $("newMacroText").value = "";
  renderMacros(); toast("マクロを追加しました");
}
function delMacro(idx) {
  state.customMacros.splice(idx, 1); save(); renderMacros(); toast("マクロを削除しました");
}

function copyText(t) {
  if (navigator.clipboard?.writeText) navigator.clipboard.writeText(t).then(() => toast("コピーしました")).catch(() => fallbackCopy(t));
  else fallbackCopy(t);
}
function fallbackCopy(t) {
  const a = document.createElement("textarea"); a.value = t; document.body.appendChild(a); a.select();
  document.execCommand("copy"); document.body.removeChild(a); toast("コピーしました");
}

// === ズレない30分バフタイマー ===
function getBuffRem() {
  return state.buffEnd ? Math.max(0, Math.ceil((state.buffEnd - Date.now()) / 1000)) : state.buffRem;
}
function toggleTimer() {
  if (state.buffEnd) {
    state.buffRem = getBuffRem(); state.buffEnd = 0;
  } else {
    const r = state.buffRem > 0 ? state.buffRem : 1800;
    state.buffEnd = Date.now() + r * 1000; state.buffWarned = r <= 180;
  }
  save(); tickAll();
}
function resetTimer() {
  state.buffEnd = 0; state.buffRem = 1800; state.buffWarned = false;
  save(); tickAll();
}

// === ズレない蜃気楼60分タイマー ===
function getMirageRem() {
  return state.mirageEnd ? Math.max(0, Math.ceil((state.mirageEnd - Date.now()) / 1000)) : state.mirageRem;
}
function toggleMirage() {
  if (state.mirageEnd) {
    state.mirageRem = getMirageRem(); state.mirageEnd = 0;
  } else {
    const r = state.mirageRem > 0 ? state.mirageRem : 3600;
    state.mirageEnd = Date.now() + r * 1000; state.mirageDone = false;
  }
  save(); tickAll();
}
function resetMirage() {
  state.mirageEnd = 0; state.mirageRem = 3600; state.mirageDone = false;
  save(); tickAll();
}
function shortenMirage(sec) {
  if (state.mirageEnd) state.mirageEnd = Math.max(Date.now(), state.mirageEnd - sec * 1000);
  else state.mirageRem = Math.max(0, state.mirageRem - sec);
  save(); tickAll(); toast(`蜃気楼タイマーを -${sec / 60}分 しました`);
}

// === ET時計・天候切替・タイマー一括更新 ===
function tickAll() {
  const etSec = Math.floor(Date.now() * 1440 / 70000);
  const etH = String(Math.floor(etSec / 3600) % 24).padStart(2, "0");
  const etM = String(Math.floor(etSec / 60) % 60).padStart(2, "0");
  const wRem = Math.ceil((28800 - (etSec % 28800)) * 7 / 144);
  $("etClock").textContent = `ET ${etH}:${etM} 🌤${fmt(wRem)}`;

  const bRem = getBuffRem();
  $("timerDisplay").textContent = fmt(bRem);
  $("timerStrip").classList.toggle("warn", bRem <= 180);
  $("timerToggleBtn").textContent = state.buffEnd ? "停止" : (bRem < 1800 && bRem > 0 ? "再開" : "開始");
  if (state.buffEnd && bRem <= 180 && bRem > 0 && !state.buffWarned) {
    state.buffWarned = true; save(); beep(); toast("30分バフ残り3分です！");
  }
  if (state.buffEnd && bRem <= 0) {
    state.buffEnd = 0; state.buffRem = 0; save(); beep([880, 660, 880]); toast("30分バフが切れました！");
  }

  const mRem = getMirageRem();
  $("mirageDisplay").textContent = mRem <= 0 ? "発生圏内！" : fmt(mRem);
  $("mirageCard").classList.toggle("ready", mRem <= 0);
  $("mirageToggleBtn").textContent = state.mirageEnd ? "停止" : (mRem < 3600 && mRem > 0 ? "再開" : "開始");
  if (state.mirageEnd && mRem <= 0 && !state.mirageDone) {
    state.mirageEnd = 0; state.mirageRem = 0; state.mirageDone = true;
    save(); beep([523, 659, 784]); toast("🌫️ 蜃気楼の発生圏内です！");
  }
}

// === スリープ防止＆データ引き継ぎ ===
let wake = null;
async function toggleWakeLock() {
  if (!("wakeLock" in navigator)) return toast("このブラウザは未対応です");
  if (wake) { await wake.release(); wake = null; $("wakeBtn").classList.remove("on"); toast("スリープ防止OFF"); }
  else { try { wake = await navigator.wakeLock.request("screen"); $("wakeBtn").classList.add("on"); toast("スリープ防止ON"); } catch { toast("有効にできませんでした"); } }
}

function exportData() { copyText(JSON.stringify(state)); }
function importData() {
  const s = prompt("バックアップ文字列を貼り付けてください"); if (!s) return;
  try { state = Object.assign({}, defState, JSON.parse(s)); save(); init(); toast("復元しました"); }
  catch { toast("形式が正しくありません"); }
}

function init() {
  setArea(state.area || "north");
  renderChests(); renderJobs(); renderBlu(); calcCoins(); calcChain(); renderMacros(); tickAll();
}
init();
setInterval(tickAll, 1000);
document.addEventListener("visibilitychange", () => { if (!document.hidden) tickAll(); });
if ("serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js").catch(() => {});
