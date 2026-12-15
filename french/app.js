// Français B1: lessons, meaning quizzes, spaced reviews, review checkpoints, a tracing notepad and the sample paper.
(function(){
"use strict";
const $ = (s, r) => (r || document).querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const today = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); };
const INTERVALS = [0, 1, 2, 4, 8, 16, 32];
const SEQ = [];
UNITS.forEach(u => { SEQ.push({type:"unit", id:u.id}); const cp = CHECKPOINTS.find(c => c.after === u.id); if (cp) SEQ.push({type:"cp", id:cp.id}); });
const unitById = id => UNITS.find(u => u.id === id);
const cpById = id => CHECKPOINTS.find(c => c.id === id);
const SCORED = ["mc", "type", "listen", "dictee", "order"];

// ---------- saved progress ----------
const KEY = "fr:state";
let S;
function load(){
  try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch(e){ S = {}; }
  S.done = S.done || {}; S.cp = S.cp || {}; S.srs = S.srs || {}; S.streak = S.streak || {last:-1, n:0};
  S.settings = Object.assign({rate:0.95, theme:"auto"}, S.settings || {}); S.paper = S.paper || {};
}
function save(){ try { localStorage.setItem(KEY, JSON.stringify(S)); } catch(e){} }
function bumpStreak(){
  const t = today();
  if (S.streak.last === t) return;
  S.streak.n = (S.streak.last === t - 1) ? S.streak.n + 1 : 1; S.streak.last = t; save();
}
function streakNow(){ const t = today(); return (S.streak.last === t || S.streak.last === t - 1) ? S.streak.n : 0; }
function applyTheme(){
  const dark = S.settings.theme === "dark" || (S.settings.theme === "auto" && window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.dataset.dark = dark ? "1" : "0";
  const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = dark ? "#141413" : "#f4f1ea";
}

// ---------- speech ----------
let frVoice = null;
function pickVoice(){
  if (!("speechSynthesis" in window)) return;
  const vs = speechSynthesis.getVoices();
  frVoice = vs.find(v => /^fr[-_]FR/i.test(v.lang) && /google/i.test(v.name)) || vs.find(v => /^fr[-_]FR/i.test(v.lang)) || vs.find(v => /^fr/i.test(v.lang)) || null;
}
function say(text, slow){
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "fr-FR"; if (frVoice) u.voice = frVoice;
  u.rate = slow ? 0.65 : S.settings.rate;
  speechSynthesis.speak(u);
}
const ICON_SPEAK = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 9v6h4l5 4V5L8 9H4zm12.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>';
const ICON_SLOW = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zm0 2a6 6 0 1 1 0 12 6 6 0 0 1 0-12zm-1 2v5l4 2.4.8-1.3-3.3-2V8z"/></svg>';
function speakBtns(text){
  return `<button class="speak" data-say="${esc(text)}" aria-label="Listen">${ICON_SPEAK}</button><button class="speak slow" data-say-slow="${esc(text)}" aria-label="Listen slowly">${ICON_SLOW}</button>`;
}
document.addEventListener("click", e => {
  const s = e.target.closest("[data-say]"); if (s){ say(s.dataset.say); return; }
  const sl = e.target.closest("[data-say-slow]"); if (sl){ say(sl.dataset.saySlow, true); return; }
  const tr = e.target.closest("[data-trace]"); if (tr){ openTrace(tr.dataset.trace, tr.dataset.mean || ""); }
});

// ---------- answer checking ----------
function norm(s){ return String(s).toLowerCase().replace(/[’`´ʼ]/g, "'").replace(/[.,!?;:«»"()]/g, " ").replace(/\s+/g, " ").trim(); }
function bare(s){ return norm(s).replace(/œ/g, "oe").normalize("NFD").replace(/[̀-ͯ]/g, ""); }
function noArticle(s){ return s.replace(/^(le |la |les |l'|un |une |des |se |s')/, ""); }
// returns "ok", "accent" (right apart from accents) or "no"
function check(input, answers){
  const n = norm(input), b = bare(input);
  for (const a of answers){ if (n === norm(a) || noArticle(n) === noArticle(norm(a))) return "ok"; }
  for (const a of answers){ if (b === bare(a) || noArticle(b) === noArticle(bare(a))) return "accent"; }
  return "no";
}

// ---------- items (things that can be reviewed) ----------
function wordItem(u, i){ return {id:`w:${u.id}:${i}`, kind:"word", u, w:u.words[i]}; }
function exItem(u, j){ return {id:`e:${u.id}:${j}`, kind:"ex", u, ex:u.ex[j]}; }
function unitItems(u){
  const out = u.words.map((_, i) => wordItem(u, i));
  u.ex.forEach((ex, j) => { if (SCORED.includes(ex.t)) out.push(exItem(u, j)); });
  return out;
}
function itemById(id){
  const [k, uid, n] = id.split(":"); const u = unitById(uid); if (!u) return null;
  return k === "w" ? (u.words[n] ? wordItem(u, +n) : null) : (u.ex[n] ? exItem(u, +n) : null);
}
function allWords(){ const out = []; UNITS.forEach(u => u.words.forEach((w, i) => out.push({u, i, w}))); return out; }
function learnedWords(){ return allWords().filter(x => S.done[x.u.id] || S.srs[`w:${x.u.id}:${x.i}`]); }
function grade(id, ok){
  const r = S.srs[id] || {b:0, d:today(), w:0};
  if (ok){ r.b = Math.min(r.b + 1, INTERVALS.length - 1); r.d = today() + INTERVALS[r.b]; }
  else { r.b = 0; r.d = today(); r.w = (r.w || 0) + 1; }
  S.srs[id] = r;
}
function dueIds(){ const t = today(); return Object.keys(S.srs).filter(id => S.srs[id].d <= t && itemById(id)); }

// ---------- one question, of any kind ----------
// q = {item, mode}; calls done(result) with result "ok" | "accent" | "no" | "skip"
function wordQuestion(item, mode){
  const [fr, en] = item.w;
  if (mode === "write") return {t:"type", q:`How do you say <b>${esc(en)}</b> in French?`, a:[fr], why:`${fr} = ${en}`, plainQ:true, sayAfter:fr};
  const pool = shuffle(allWords().filter(x => x.w[1] !== en)).slice(0, 3).map(x => x.w[1]);
  if (mode === "hear") return {t:"listen", say:fr, q:"What does it mean?", o:[en, ...pool], a:0, why:`${fr} = ${en}`};
  return {t:"mc", q:`What does <b class="frq">${esc(fr)}</b> mean?`, o:[en, ...pool], a:0, why:`${fr} = ${en}`, plainQ:true, sayFirst:fr};
}
function renderQuestion(box, ex, done){
  window.__frCur = ex;
  box.innerHTML = "";
  const qHtml = ex.plainQ ? ex.q : esc(ex.q).replace("___", '<span class="blank"></span>');
  const fb = (res, extra) => {
    const div = document.createElement("div");
    const cls = res === "ok" ? "ok" : res === "accent" ? "meh" : "no";
    const head = res === "ok" ? "Correct!" : res === "accent" ? "Almost: check the accents." : "Not quite.";
    div.className = "feedback " + cls;
    div.innerHTML = `<b>${head}</b>${extra || ""}${ex.why && res !== "ok" ? `<div>${esc(ex.why)}</div>` : ""}`;
    const next = document.createElement("button"); next.className = "btn primary"; next.textContent = "Continue"; next.style.marginTop = "10px";
    next.onclick = () => done(res); div.appendChild(document.createElement("br")); div.appendChild(next);
    box.appendChild(div); next.focus({preventScroll:true}); div.scrollIntoView({block:"nearest", behavior:"smooth"});
    if (ex.sayAfter) say(ex.sayAfter);
  };
  if (ex.t === "mc" || ex.t === "listen"){
    const order = shuffle(ex.o.map((o, i) => i));
    box.insertAdjacentHTML("beforeend", (ex.t === "listen" ? `<div class="row" style="margin-bottom:10px">${speakBtns(ex.say)}<span class="muted">Listen, then choose.</span></div>` : "") +
      `<div class="q">${qHtml}${ex.sayFirst ? ` <button class="icon-btn" data-say="${esc(ex.sayFirst)}">${ICON_SPEAK.replace("<svg", '<svg width="18" height="18"')}</button>` : ""}</div><div class="opts"></div>`);
    const opts = $(".opts", box);
    order.forEach(i => {
      const b = document.createElement("button"); b.className = "opt"; b.textContent = ex.o[i];
      b.onclick = () => {
        if (opts.dataset.locked) return; opts.dataset.locked = 1;
        const ok = i === ex.a; b.classList.add(ok ? "right" : "wrong");
        if (!ok) [...opts.children][order.indexOf(ex.a)].classList.add("right");
        fb(ok ? "ok" : "no", ok ? "" : `<div>Answer: ${esc(ex.o[ex.a])}</div>`);
      };
      opts.appendChild(b);
    });
    if (ex.t === "listen") setTimeout(() => say(ex.say), 250);
    if (ex.sayFirst) setTimeout(() => say(ex.sayFirst), 250);
    return;
  }
  if (ex.t === "type" || ex.t === "dictee"){
    const isD = ex.t === "dictee";
    box.insertAdjacentHTML("beforeend", (isD ? `<div class="row" style="margin-bottom:10px">${speakBtns(ex.say)}<span class="muted">Write what you hear.</span></div><div class="q">Dictée</div>` : `<div class="q">${qHtml}</div>`) +
      `<input class="answer" autocomplete="off" autocapitalize="off" spellcheck="false" lang="fr" placeholder="${isD ? "Type the sentence" : "Your answer"}">${accentBar()}<div class="row" style="margin-top:12px"><button class="btn ghost small" data-act="skip">I don't know</button><span class="spacer"></span><button class="btn primary" data-act="check">Check</button></div>`);
    const inp = $("input", box); wireAccents(box, inp);
    const answers = isD ? [ex.say] : ex.a;
    let locked = false;
    const go = give => {
      if (locked) return; if (!give && !inp.value.trim()) { inp.focus(); return; }
      locked = true; inp.disabled = true; $(".row:last-of-type", box).hidden = true;
      const res = give ? "no" : check(inp.value, answers);
      fb(res, res === "ok" ? (isD ? `<div>${esc(ex.say)}</div>` : "") : `<div>Answer: <b>${esc(answers[0])}</b></div>${isD && ex.en ? `<div class="muted small">${esc(ex.en)}</div>` : ""}`);
    };
    $('[data-act="check"]', box).onclick = () => go(false);
    $('[data-act="skip"]', box).onclick = () => go(true);
    inp.addEventListener("keydown", e => { if (e.key === "Enter") go(false); });
    if (isD) setTimeout(() => say(ex.say), 250); else setTimeout(() => inp.focus({preventScroll:true}), 50);
    return;
  }
  if (ex.t === "order"){
    const words = ex.a.split(" ");
    let bank = shuffle(words.map((w, i) => i)); if (words.length > 2 && bank.every((v, i) => v === i)) bank.reverse();
    let built = [];
    box.insertAdjacentHTML("beforeend", `<div class="q">Put the words in order</div><p class="muted">${esc(ex.en)}</p><div class="tiles answer-tiles"></div><div class="tiles bank" style="margin-top:10px"></div><div class="row" style="margin-top:12px"><button class="btn ghost small" data-act="reset">Start again</button><span class="spacer"></span><button class="btn primary" data-act="check">Check</button></div>`);
    const at = $(".answer-tiles", box), bt = $(".bank", box);
    const draw = () => {
      at.innerHTML = ""; bt.innerHTML = "";
      built.forEach((i, k) => { const t = document.createElement("button"); t.className = "tile"; t.textContent = words[i]; t.onclick = () => { built.splice(k, 1); bank.push(i); draw(); }; at.appendChild(t); });
      bank.forEach((i, k) => { const t = document.createElement("button"); t.className = "tile"; t.textContent = words[i]; t.onclick = () => { bank.splice(k, 1); built.push(i); say(words[i]); draw(); }; bt.appendChild(t); });
    };
    draw();
    $('[data-act="reset"]', box).onclick = () => { bank = bank.concat(built); built = []; draw(); };
    $('[data-act="check"]', box).onclick = function(){
      if (built.length < words.length) return;
      this.closest(".row").hidden = true; at.style.pointerEvents = "none"; bt.style.pointerEvents = "none";
      const ok = norm(built.map(i => words[i]).join(" ")) === norm(ex.a);
      fb(ok ? "ok" : "no", `<div>${esc(ex.a)}</div>`); say(ex.a);
    };
    return;
  }
}
function accentBar(){ return `<div class="accents">${["é","è","ê","à","â","ç","ù","û","î","ï","ô","œ","ë","'"].map(c => `<button type="button" data-ch="${c}">${c}</button>`).join("")}</div>`; }
function wireAccents(box, inp){
  box.querySelectorAll("[data-ch]").forEach(b => b.addEventListener("pointerdown", e => {
    e.preventDefault();
    const s = inp.selectionStart ?? inp.value.length, en = inp.selectionEnd ?? inp.value.length;
    inp.value = inp.value.slice(0, s) + b.dataset.ch + inp.value.slice(en);
    inp.focus(); inp.setSelectionRange(s + 1, s + 1);
    inp.dispatchEvent(new Event("input"));
  }));
}

// ---------- a queue of questions where wrong ones come back ----------
// items: [{key, ex, onResult?}] ; repeatWrong: put wrong ones at the end until right
function runQueue(box, items, opts){
  const queue = items.slice(); const first = {}; let pos = 0; const total = items.length;
  const results = [];
  const step = () => {
    if (!queue.length){ opts.finish(first, results); return; }
    const it = queue.shift(); pos++;
    if (opts.progress) opts.progress(Math.min(1, (total - queue.length - 1) / total));
    renderQuestion(box, it.ex, res => {
      const ok = res === "ok" || res === "accent";
      if (!(it.key in first)){ first[it.key] = ok; results.push({it, ok}); }
      if (it.onResult) it.onResult(ok, it.key in first && first[it.key] === ok && results[results.length - 1].it === it);
      if (!ok && opts.repeatWrong) queue.push(it);
      window.scrollTo({top:0, behavior:"smooth"});
      step();
    });
  };
  step();
}

// ---------- screens ----------
const app = () => $("#app");
let pad = null;
function setNav(name){
  document.querySelectorAll(".nav [data-go]").forEach(b => b.setAttribute("aria-current", b.dataset.go === name ? "page" : "false"));
  $(".nav").hidden = name === "lesson";
  const due = dueIds().length; const c = $("#dueCount"); c.textContent = due; c.hidden = !due;
}
function isDone(step){ return step.type === "unit" ? !!S.done[step.id] : !!(S.cp[step.id] && S.cp[step.id].passed); }
function unlocked(i){ return i === 0 || isDone(SEQ[i - 1]); }
function nextStep(){ for (let i = 0; i < SEQ.length; i++) if (!isDone(SEQ[i])) return {i, step:SEQ[i]}; return null; }

function home(){
  setNav("home");
  const due = dueIds().length, nx = nextStep();
  const doneN = UNITS.filter(u => S.done[u.id]).length;
  let nextLabel = "All lessons done", nextHref = "#review";
  if (nx){ if (nx.step.type === "unit"){ const u = unitById(nx.step.id); nextLabel = `Lesson ${UNITS.indexOf(u) + 1}: ${u.title}`; nextHref = `#lesson/${u.id}`; } else { const c = cpById(nx.step.id); nextLabel = `${c.title}: check before you move on`; nextHref = `#check/${c.id}`; } }
  let html = `<section class="card"><div class="hero"><div style="flex:1;min-width:220px"><div class="big">Bonjour !</div><p class="muted" style="margin:4px 0 0">Your road to DELF B1, one short lesson at a time.</p></div>
    <div class="row">${due ? `<a class="btn" href="#review">Review ${due} due</a>` : ""}<a class="btn primary" href="${nextHref}">${nx ? "Continue" : "Practise"}</a></div></div>
    <div class="muted small" style="margin-top:8px">Next: ${esc(nextLabel)}</div>
    <div class="stats"><div class="stat"><b>${doneN}/${UNITS.length}</b><span>lessons</span></div><div class="stat"><b>${learnedWords().length}</b><span>words learned</span></div><div class="stat"><b>${streakNow()}</b><span>day streak</span></div></div></section>`;
  html += `<div class="sec">Your path</div><div class="path">`;
  SEQ.forEach((st, i) => {
    const open = unlocked(i), done = isDone(st);
    if (st.type === "unit"){
      const u = unitById(st.id), n = UNITS.indexOf(u) + 1, d = S.done[u.id];
      html += `<a class="unit ${done ? "done" : ""} ${open ? "" : "locked"}" ${open ? `href="#lesson/${u.id}"` : ""} style="text-decoration:none;color:inherit"><span class="num">${done ? "✓" : n}</span><span><span class="t">${esc(u.title)}</span><br><span class="s">${esc(u.en)} · ${esc(u.part)}</span></span><span class="right">${d ? `<span class="stars">${"★".repeat(d.stars)}${"☆".repeat(3 - d.stars)}</span>` : open ? "Start" : "🔒"}</span></a>`;
    } else {
      const c = cpById(st.id), r = S.cp[c.id];
      html += `<a class="unit cp ${done ? "done" : ""} ${open ? "" : "locked"}" ${open ? `href="#check/${c.id}"` : ""} style="text-decoration:none;color:inherit"><span class="num">${done ? "✓" : "↺"}</span><span><span class="t">${esc(c.title)}</span><br><span class="s">${esc(c.en)} · pass with 80% to go on</span></span><span class="right">${r ? `Best ${r.best}%` : open ? "Take it" : "🔒"}</span></a>`;
    }
  });
  html += `</div><div class="sec">The exam</div><a class="unit" href="#paper" style="text-decoration:none;color:inherit"><span class="num">B1</span><span><span class="t">Sample paper, word by word</span><br><span class="s">The official DELF B1 sample paper, every part explained</span></span><span class="right">Open</span></a>`;
  app().innerHTML = html;
}

// ---------- lesson ----------
function lesson(uid){
  const u = unitById(uid); if (!u){ location.hash = "#home"; return; }
  const idx = SEQ.findIndex(s => s.id === uid);
  if (!unlocked(idx)){ location.hash = "#home"; return; }
  setNav("lesson");
  const n = UNITS.indexOf(u) + 1;
  app().innerHTML = `<div class="lesson-head"><a class="icon-btn" href="#home" aria-label="Close">✕</a><div class="progress"><i style="width:0"></i></div></div><div class="step-label" id="stepLabel"></div><div id="stage"></div>`;
  const stage = $("#stage"), label = $("#stepLabel"), bar = $(".progress i");
  const phases = ["Learn", "Words", "Meanings", "Practice"];
  const setP = (ph, frac) => { const k = phases.indexOf(ph); bar.style.width = Math.round(((k + (frac || 0)) / phases.length) * 100) + "%"; };
  const missed = new Set(); let firstRight = 0, firstTotal = 0;

  // 1. teaching cards
  let t = 0;
  const teach = () => {
    setP("Learn", t / u.teach.length); label.textContent = `Lesson ${n} · Learn · ${t + 1} of ${u.teach.length}`;
    const c = u.teach[t];
    stage.innerHTML = `<div class="card teach"><h3>${esc(c.h)}</h3>${c.html}</div><div class="row end" style="margin-top:12px">${t ? '<button class="btn" id="back">Back</button>' : ""}<button class="btn primary" id="go">${t < u.teach.length - 1 ? "Next" : "Learn the words"}</button></div>`;
    if (t) $("#back").onclick = () => { t--; teach(); };
    $("#go").onclick = () => { if (t < u.teach.length - 1){ t++; teach(); } else { w = 0; wordsStep(); } window.scrollTo(0, 0); };
  };
  // 2. words: hear, see the meaning, trace
  let w = 0;
  const wordsStep = () => {
    setP("Words", w / u.words.length); label.textContent = `Lesson ${n} · Words · ${w + 1} of ${u.words.length}`;
    const [fr, en, exf, exe] = u.words[w];
    stage.innerHTML = `<div class="card"><div class="row"><div style="flex:1;min-width:0"><div class="fr">${esc(fr)}</div><div class="en">${esc(en)}</div></div>${speakBtns(fr)}</div>
      <div class="example" data-say="${esc(exf)}" style="cursor:pointer"><div class="f">${esc(exf)}</div><div class="muted small">${esc(exe)}</div></div>
      <canvas class="pad"></canvas>
      <div class="pad-tools"><button class="btn small" data-p="undo">Undo</button><button class="btn small" data-p="clear">Clear</button><button class="btn small" data-p="hide">Hide the word</button><span class="spacer"></span>${w ? '<button class="btn" data-p="back">Back</button>' : ""}<button class="btn primary" data-p="next">${w < u.words.length - 1 ? "Next word" : "Test the meanings"}</button></div></div>
      <p class="muted small" style="margin-top:10px">Say it, then write over the faded word. Tap the example sentence to hear it.</p>`;
    pad = new Pad($("canvas.pad", stage)); pad.setText(fr);
    padTools(stage, pad, fr);
    if (w) $('[data-p="back"]', stage).onclick = () => { w--; wordsStep(); };
    $('[data-p="next"]', stage).onclick = () => { if (w < u.words.length - 1){ w++; wordsStep(); } else meanings(); window.scrollTo(0, 0); };
    setTimeout(() => say(fr), 300);
  };
  // 3. meanings: French → meaning for every word, then meaning → French; wrong ones come back
  const meanings = () => {
    const items = [];
    u.words.forEach((_, i) => { const it = wordItem(u, i); items.push({key:it.id + ":m", id:it.id, ex:wordQuestion(it, "mean")}); });
    shuffle(u.words.map((_, i) => i)).forEach(i => { const it = wordItem(u, i); items.push({key:it.id + ":w", id:it.id, ex:wordQuestion(it, "write")}); });
    label.textContent = `Lesson ${n} · Meanings`;
    stage.innerHTML = `<div class="card" id="qbox"></div>`;
    runQueue($("#qbox"), items, {repeatWrong:true, progress:f => setP("Meanings", f), finish:(first) => {
      for (const k in first){ firstTotal++; if (first[k]) firstRight++; else missed.add(k.replace(/:[mw]$/, "")); }
      practice();
    }});
  };
  // 4. practice: grammar, listening, reading, writing, speaking
  const practice = () => {
    label.textContent = `Lesson ${n} · Practice`;
    const list = u.ex.map((ex, j) => ({ex, j}));
    let k = 0; const queue = []; // scored items wrong first time are repeated at the end
    stage.innerHTML = `<div class="card" id="qbox"></div>`;
    const box = $("#qbox");
    const next = () => {
      window.scrollTo({top:0, behavior:"smooth"});
      if (k >= list.length && !queue.length) return finish();
      const total = list.length; setP("Practice", Math.min(1, k / total));
      if (k >= list.length){ const it = queue.shift(); renderQuestion(box, it.ex, res => { if (res === "no" || res === "skip") queue.push(it); next(); }); return; }
      const {ex, j} = list[k++];
      const key = `e:${u.id}:${j}`;
      if (SCORED.includes(ex.t)){
        renderQuestion(box, ex, res => { const ok = res === "ok" || res === "accent"; firstTotal++; if (ok) firstRight++; else { missed.add(key); queue.push({ex}); } next(); });
      } else if (ex.t === "read") readEx(box, ex, (r, tot) => { firstRight += r; firstTotal += tot; next(); });
      else if (ex.t === "write") writeEx(box, ex, next);
      else if (ex.t === "speak") speakEx(box, ex, next);
      else next();
    };
    next();
  };
  const finish = () => {
    setP("Practice", 1); bar.style.width = "100%"; label.textContent = `Lesson ${n} · Done`;
    const pct = firstTotal ? Math.round(firstRight / firstTotal * 100) : 100;
    const stars = pct >= 90 ? 3 : pct >= 70 ? 2 : 1;
    const prev = S.done[u.id];
    S.done[u.id] = {stars:Math.max(stars, prev ? prev.stars : 0), pct:Math.max(pct, prev ? prev.pct : 0), at:Date.now()};
    unitItems(u).forEach(it => {
      if (!S.srs[it.id]) S.srs[it.id] = {b:missed.has(it.id) ? 0 : 1, d:today() + 1, w:missed.has(it.id) ? 1 : 0};
      else if (missed.has(it.id)) grade(it.id, false);
    });
    bumpStreak(); save();
    const i = SEQ.findIndex(s => s.id === u.id), nx = SEQ[i + 1];
    const nxBtn = !nx ? "" : nx.type === "cp" ? `<a class="btn primary" href="#check/${nx.id}">Take ${esc(cpById(nx.id).title)}</a>` : `<a class="btn primary" href="#lesson/${nx.id}">Next lesson</a>`;
    stage.innerHTML = `<div class="card" style="text-align:center"><div class="big-result">${pct}%</div><div class="stars" style="font-size:28px;margin:6px 0">${"★".repeat(stars)}${"☆".repeat(3 - stars)}</div>
      <p>right first time. ${missed.size ? `${missed.size} thing${missed.size > 1 ? "s" : ""} you missed will come back in your reviews.` : "Everything goes into your reviews, so it comes back before you forget it."}</p>
      ${nx && nx.type === "cp" ? `<div class="tip" style="text-align:left">Next is a review check. It tests lessons ${esc(cpById(nx.id).covers.map(id => UNITS.indexOf(unitById(id)) + 1).join(", "))}, and you need 80% to unlock the next lessons.</div>` : ""}
      <div class="row" style="justify-content:center;margin-top:14px"><a class="btn" href="#home">Home</a><a class="btn" href="#lesson/${u.id}" onclick="setTimeout(()=>dispatchEvent(new HashChangeEvent('hashchange')),0)">Do it again</a>${nxBtn}</div></div>`;
  };
  teach();
}
function padTools(root, p, text){
  let hidden = false;
  root.querySelector('[data-p="undo"]').onclick = () => p.undo();
  root.querySelector('[data-p="clear"]').onclick = () => { p.clear(); if (hidden) p.setGuide(false); };
  const hb = root.querySelector('[data-p="hide"]');
  if (hb) hb.onclick = () => {
    if (!hidden){ hidden = true; p.clear(); p.setGuide(false); hb.textContent = "Check my writing"; }
    else if (!p.overlay){ p.reveal(); hb.textContent = "Show the word again"; }
    else { hidden = false; p.clear(); p.setGuide(true); hb.textContent = "Hide the word"; }
  };
}

function readEx(box, ex, done){
  const sentences = ex.text.match(/[^.!?]+[.!?]+["»]?|[^.!?]+$/g) || [ex.text];
  box.innerHTML = `<div class="q">${esc(ex.title)}</div><div class="row" style="margin-bottom:10px">${speakBtns(ex.text)}<span class="muted small">Listen to all of it, or tap one sentence.</span></div>
    <div class="reading">${sentences.map(s => `<span data-say="${esc(s.trim())}" style="cursor:pointer">${esc(s)}</span>`).join(" ")}</div><div id="rq" style="margin-top:16px"></div>`;
  let i = 0, right = 0;
  const rq = $("#rq", box);
  const ask = () => {
    if (i >= ex.qs.length) return done(right, ex.qs.length);
    const q = ex.qs[i];
    const sub = document.createElement("div"); rq.innerHTML = ""; rq.appendChild(sub);
    renderQuestion(sub, {t:"mc", q:q.q, o:q.o, a:q.a}, res => { if (res === "ok") right++; i++; ask(); });
  };
  ask();
}
function wordCount(t){ return (t.trim().match(/[A-Za-zÀ-ÿœŒ]+(?:['’-][A-Za-zÀ-ÿœŒ]+)*/g) || []).length; }
function writeEx(box, ex, done){
  box.innerHTML = `<div class="step-label">Writing</div><div class="q">${esc(ex.prompt)}</div><textarea class="answer" lang="fr" spellcheck="false" placeholder="Écrivez ici..."></textarea>${accentBar()}
    <div class="row" style="margin-top:8px"><span class="chip" id="wc">0 words</span><span class="muted small">Aim for ${ex.min}+</span></div>
    ${ex.checks ? `<ul class="checks">${ex.checks.map((c, i) => `<li data-i="${i}">${esc(c.label)}</li>`).join("")}</ul>` : ""}
    <div class="row"><button class="btn" id="model">Show a model answer</button><span class="spacer"></span><button class="btn primary" id="wdone">Done</button></div><div id="modelBox"></div>`;
  const ta = $("textarea", box); wireAccents(box, ta);
  const key = "w:" + (ex.prompt.length + ":" + ex.min); ta.value = (S.writing || {})[key] || "";
  const upd = () => {
    const n = wordCount(ta.value); $("#wc", box).textContent = n + " words"; $("#wc", box).style.background = n >= ex.min ? "var(--okbg)" : "";
    (ex.checks || []).forEach((c, i) => { const li = box.querySelector(`li[data-i="${i}"]`); try { li.classList.toggle("yes", new RegExp(c.re, "i").test(ta.value)); } catch(e){} });
    S.writing = S.writing || {}; S.writing[key] = ta.value; save();
  };
  ta.addEventListener("input", upd); upd();
  $("#model", box).onclick = () => { if (!ex.model){ $("#modelBox", box).innerHTML = `<p class="muted">No model for this one: use the plan above.</p>`; return; } $("#modelBox", box).innerHTML = `<div class="reading" style="margin-top:12px;white-space:pre-line">${esc(ex.model)}</div><div class="row" style="margin-top:8px">${speakBtns(ex.model)}</div>`; };
  $("#wdone", box).onclick = () => done();
}
function speakEx(box, ex, done){
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  box.innerHTML = `<div class="step-label">Speaking</div><div class="row"><div style="flex:1"><div class="fr sm">${esc(ex.fr)}</div><div class="en">${esc(ex.en)}</div></div>${speakBtns(ex.fr)}</div>
    <p class="muted" style="margin-top:12px">Listen, then say it out loud.${SR ? " Tap the microphone and speak." : ""}</p>
    <div class="row">${SR ? '<button class="btn primary" id="mic">🎤 Say it</button>' : ""}<span class="spacer"></span><button class="btn" id="sdone">${SR ? "Skip" : "I said it"}</button></div><div id="heard"></div>`;
  $("#sdone", box).onclick = () => done();
  if (!SR) return;
  $("#mic", box).onclick = function(){
    const r = new SR(); r.lang = "fr-FR"; r.interimResults = false; r.maxAlternatives = 3;
    this.disabled = true; this.textContent = "Listening...";
    r.onresult = e => {
      const alts = [...e.results[0]].map(a => a.transcript);
      const target = bare(ex.fr).split(" ");
      let best = 0, bestT = alts[0];
      alts.forEach(t => { const got = new Set(bare(t).split(" ")); const hit = target.filter(w => got.has(w)).length / target.length; if (hit > best){ best = hit; bestT = t; } });
      const pct = Math.round(best * 100);
      $("#heard", box).innerHTML = `<div class="feedback ${pct >= 70 ? "ok" : "meh"}"><b>${pct >= 70 ? "Très bien !" : "Try once more"}</b><div>I heard: « ${esc(bestT)} » (${pct}% of the words)</div></div>`;
      $("#sdone", box).textContent = "Continue";
    };
    r.onerror = () => { $("#heard", box).innerHTML = `<div class="feedback meh">The microphone didn't work here. Say it out loud anyway, then continue.</div>`; };
    r.onend = () => { this.disabled = false; this.textContent = "🎤 Say it again"; };
    r.start();
  };
}

// ---------- review checks (gate the next lessons) ----------
function checkpoint(cid){
  const c = cpById(cid); if (!c){ location.hash = "#home"; return; }
  const idx = SEQ.findIndex(s => s.id === cid);
  if (!unlocked(idx)){ location.hash = "#home"; return; }
  setNav("lesson");
  // favour things missed before and things in low boxes, but cover every lesson
  const pool = [];
  c.covers.forEach(uid => unitItems(unitById(uid)).forEach(it => { const r = S.srs[it.id] || {b:1, w:0}; pool.push({it, weight:1 + (r.w || 0) * 2 + Math.max(0, 3 - r.b) + Math.random() * 2}); }));
  pool.sort((a, b) => b.weight - a.weight);
  const per = {}; const chosen = [];
  for (const p of pool){ const u = p.it.u.id; if ((per[u] || 0) < Math.ceil(c.n / c.covers.length) + 1 && chosen.length < c.n){ per[u] = (per[u] || 0) + 1; chosen.push(p.it); } }
  const modes = ["mean", "write", "hear"];
  const items = shuffle(chosen).map((it, i) => ({key:it.id, it, ex:it.kind === "word" ? wordQuestion(it, modes[i % 3]) : it.ex}));
  app().innerHTML = `<div class="lesson-head"><a class="icon-btn" href="#home" aria-label="Close">✕</a><div class="progress"><i style="width:0"></i></div></div><div class="step-label">${esc(c.title)} · ${items.length} questions · pass with 80%</div>
    <div class="card" id="qbox"><div class="q">${esc(c.title)}</div><p>This checks that lessons ${esc(c.covers.map(id => UNITS.indexOf(unitById(id)) + 1).join(", "))} have really stuck: meanings, writing the French, listening and grammar. Wrong answers aren't repeated during the check, but they go straight into your reviews.</p><button class="btn primary" id="start">Start</button></div>`;
  const bar = $(".progress i");
  $("#start").onclick = () => runQueue($("#qbox"), items, {repeatWrong:false, progress:f => bar.style.width = Math.round(f * 100) + "%", finish:(first, results) => {
    bar.style.width = "100%";
    results.forEach(r => grade(r.it.it.id, r.ok));
    const right = results.filter(r => r.ok).length, pct = Math.round(right / results.length * 100), passed = pct >= 80;
    const prev = S.cp[c.id] || {best:0, passed:false};
    S.cp[c.id] = {best:Math.max(prev.best, pct), passed:prev.passed || passed, last:pct};
    bumpStreak(); save();
    const byU = {}; results.forEach(r => { const id = r.it.it.u.id; byU[id] = byU[id] || [0, 0]; byU[id][1]++; if (r.ok) byU[id][0]++; });
    const weak = Object.keys(byU).filter(id => byU[id][0] / byU[id][1] < 0.7);
    const wrong = results.filter(r => !r.ok);
    const i = SEQ.findIndex(s => s.id === c.id), nx = SEQ[i + 1];
    $("#qbox").innerHTML = `<div style="text-align:center"><div class="big-result">${pct}%</div><p style="margin-top:8px"><b>${passed ? "Passed! The next lessons are open." : "Not yet: you need 80%."}</b></p></div>
      ${weak.length ? `<p>Worth going over again: ${weak.map(id => `<a href="#lesson/${id}">Lesson ${UNITS.indexOf(unitById(id)) + 1}</a>`).join(", ")}.</p>` : ""}
      ${wrong.length ? `<div class="sec">What you missed</div><div class="words-list">${wrong.map(r => { const it = r.it.it; const txt = it.kind === "word" ? `<span class="f">${esc(it.w[0])}</span> <span class="e">${esc(it.w[1])}</span>` : `<span class="f">${esc(answerText(it.ex))}</span>`; return `<div class="wordrow">${txt}</div>`; }).join("")}</div>` : ""}
      <div class="row" style="justify-content:center;margin-top:14px"><a class="btn" href="#home">Home</a>${wrong.length ? '<a class="btn" href="#review">Review the misses</a>' : ""}${passed && nx ? `<a class="btn primary" href="#lesson/${nx.id}">Next lesson</a>` : ""}${!passed ? `<button class="btn primary" onclick="dispatchEvent(new HashChangeEvent('hashchange'))">Try again</button>` : ""}</div>`;
  }});
}
function answerText(ex){
  if (ex.t === "mc" || ex.t === "listen") return (ex.say ? ex.say + " → " : ex.q.replace("___", "…") + " → ") + ex.o[ex.a];
  if (ex.t === "type") return ex.q.replace("___", ex.a[0]);
  if (ex.t === "dictee") return ex.say;
  if (ex.t === "order") return ex.a;
  return "";
}

// ---------- daily review ----------
function review(){
  setNav("review");
  const due = shuffle(dueIds());
  const weak = Object.keys(S.srs).filter(id => itemById(id)).sort((a, b) => (S.srs[a].b - S.srs[b].b) || ((S.srs[b].w || 0) - (S.srs[a].w || 0))).slice(0, 12);
  if (!Object.keys(S.srs).length){ app().innerHTML = `<div class="card"><div class="q">Nothing to review yet</div><p class="muted">Finish your first lesson and its words and sentences will come back here on the right days: tomorrow, then 2, 4, 8, 16 and 32 days later. Anything you get wrong comes back the same day.</p><a class="btn primary" href="#home">Go to lessons</a></div>`; return; }
  const ids = due.length ? due.slice(0, 20) : weak;
  app().innerHTML = `<div class="card"><div class="q">${due.length ? `${due.length} to review today` : "All caught up!"}</div><p class="muted">${due.length ? "Meanings, writing the French, listening and grammar from your lessons. Anything you miss comes back at the end." : "Nothing is due. You can still practise your weakest items."}</p><button class="btn primary" id="start">${due.length ? `Start (${ids.length})` : "Practise weak items"}</button></div>`;
  $("#start").onclick = () => {
    const modes = ["mean", "write", "hear"];
    const items = ids.map(id => { const it = itemById(id); const r = S.srs[id]; const mode = r.b <= 1 ? (Math.random() < .6 ? "mean" : "hear") : modes[Math.floor(Math.random() * 3)]; return {key:id, it, ex:it.kind === "word" ? wordQuestion(it, mode) : it.ex}; });
    app().innerHTML = `<div class="lesson-head"><a class="icon-btn" href="#home" aria-label="Close">✕</a><div class="progress"><i style="width:0"></i></div></div><div class="card" id="qbox"></div>`;
    const bar = $(".progress i");
    runQueue($("#qbox"), items, {repeatWrong:true, progress:f => bar.style.width = Math.round(f * 100) + "%", finish:(first, results) => {
      if (due.length) results.forEach(r => grade(r.it.key, r.ok)); else results.forEach(r => { if (!r.ok) grade(r.it.key, false); });
      bumpStreak(); save(); setNav("review");
      const right = results.filter(r => r.ok).length;
      $("#qbox").innerHTML = `<div style="text-align:center"><div class="big-result">${right}/${results.length}</div><p>right first time. Missed ones will come back tomorrow.</p><div class="row" style="justify-content:center"><a class="btn" href="#home">Home</a><button class="btn primary" onclick="dispatchEvent(new HashChangeEvent('hashchange'))">More</button></div></div>`;
    }});
  };
}

// ---------- notepad ----------
function notepad(){
  setNav("write");
  const learned = learnedWords();
  const source = learned.length ? learned : allWords().filter(x => x.u.id === "u1");
  let list = source.map(x => ({fr:x.w[0], en:x.w[1]})), i = 0, memory = false;
  app().innerHTML = `<div class="card"><div class="row"><div style="flex:1;min-width:0"><div class="step-label" id="np-pos"></div><div class="fr" id="np-fr"></div><div class="en" id="np-en"></div></div><span id="np-say"></span></div>
    <div class="row" style="margin-top:8px"><button class="btn small" id="np-mode">Write from memory</button><button class="btn small" id="np-mix">Shuffle</button><button class="btn small" id="np-own">My own text</button></div>
    <canvas class="pad tall"></canvas>
    <div class="pad-tools"><button class="btn small" data-p="undo">Undo</button><button class="btn small" data-p="clear">Clear</button><button class="btn small" id="np-check" hidden>Check my writing</button><span class="spacer"></span><button class="btn" id="np-prev">Back</button><button class="btn primary" id="np-next">Next</button></div></div>
    <p class="muted small" style="margin-top:10px">${learned.length ? `${learned.length} words from your lessons.` : "Words from lesson 1 (finish lessons to add more)."} In "Write from memory" you see only the meaning: write the French, then check it.</p>`;
  pad = new Pad($("canvas.pad"));
  const show = () => {
    const x = list[i];
    $("#np-pos").textContent = `${i + 1} of ${list.length}`;
    $("#np-fr").textContent = memory ? "?" : x.fr; $("#np-en").textContent = x.en || "";
    $("#np-say").innerHTML = speakBtns(x.fr);
    pad.setText(x.fr); pad.setGuide(!memory); $("#np-check").hidden = !memory;
  };
  $('[data-p="undo"]').onclick = () => pad.undo();
  $('[data-p="clear"]').onclick = () => { pad.clear(); pad.setGuide(!memory); };
  $("#np-check").onclick = () => { pad.reveal(); $("#np-fr").textContent = list[i].fr; say(list[i].fr); };
  $("#np-mode").onclick = function(){ memory = !memory; this.textContent = memory ? "Trace the word" : "Write from memory"; show(); if (memory) say(list[i].fr); };
  $("#np-mix").onclick = () => { list = shuffle(list); i = 0; show(); };
  $("#np-own").onclick = () => { const t = prompt("Type the French you want to practise:"); if (t && t.trim()){ list.splice(i, 0, {fr:t.trim(), en:""}); show(); } };
  $("#np-prev").onclick = () => { i = (i - 1 + list.length) % list.length; show(); if (memory) say(list[i].fr); };
  $("#np-next").onclick = () => { i = (i + 1) % list.length; show(); if (memory) say(list[i].fr); };
  show();
}
// a notepad for one word, opened from anywhere (✎ buttons)
function openTrace(text, mean){
  const d = $("#traceDlg");
  $("#tr-fr").textContent = text; $("#tr-en").textContent = mean; $("#tr-say").innerHTML = speakBtns(text);
  d.showModal();
  const p = new Pad($("#traceDlg canvas")); p.setText(text);
  padTools(d, p, text);
  const hb = d.querySelector('[data-p="hide"]'); hb.textContent = "Hide the word";
  say(text);
}

// ---------- words ----------
function words(){
  setNav("words");
  const units = UNITS.filter(u => S.done[u.id]);
  const list = units.length ? units : [UNITS[0]];
  app().innerHTML = `<p class="muted">${units.length ? "Your words. The dots show how well each one has stuck (it fills up as you get it right in reviews)." : "Finish lesson 1 and your words appear here. Here's a peek at lesson 1."}</p>` +
    list.map(u => `<div class="sec">Lesson ${UNITS.indexOf(u) + 1} · ${esc(u.title)}</div><div class="words-list">${u.words.map((w, i) => { const r = S.srs[`w:${u.id}:${i}`]; const b = r ? r.b : 0; return `<div class="wordrow"><button class="icon-btn" data-say="${esc(w[0])}" aria-label="Listen">🔊</button><div style="min-width:0"><div class="f">${esc(w[0])}</div><div class="e">${esc(w[1])}</div></div><span class="box-dots">${[1,2,3,4,5].map(k => `<i class="${b >= k ? "on" : ""}"></i>`).join("")}</span><button class="icon-btn" data-trace="${esc(w[0])}" data-mean="${esc(w[1])}" aria-label="Write it">✎</button></div>`; }).join("")}</div>`).join("");
}

// ---------- the sample paper ----------
function paperList(){
  setNav("paper");
  app().innerHTML = `<div class="card"><div class="q" style="margin-bottom:4px">${esc(PAPER.name)}</div><p class="muted small">${esc(PAPER.source)}. Texts and questions are quoted from the candidate booklet; translations, word notes and reading answers are mine. The booklet comes without audio, transcripts or an answer key.</p></div>
    <div class="path" style="margin-top:14px">${PAPER.parts.map((p, i) => `<a class="unit ${S.paper[p.id] ? "done" : ""}" href="#paper/${p.id}" style="text-decoration:none;color:inherit"><span class="num">${S.paper[p.id] ? "✓" : i}</span><span><span class="t">${esc(p.title)}</span><br><span class="s">${esc(p.en)}</span></span><span class="right">Open</span></a>`).join("")}</div>`;
}
function paperPart(pid){
  const p = PAPER.parts.find(x => x.id === pid); if (!p){ location.hash = "#paper"; return; }
  setNav("paper");
  const pi = PAPER.parts.indexOf(p), nx = PAPER.parts[pi + 1];
  let html = `<div class="row" style="margin-bottom:10px"><a class="icon-btn" href="#paper">← All parts</a></div><div class="card teach"><h3>${esc(p.title)}</h3><p class="muted">${esc(p.en)}</p>${p.intro}</div><div class="card paper-breakdown" style="margin-top:12px">`;
  p.lines.forEach((l, k) => {
    if (l.h){ html += `<div class="sec" style="margin-top:${k ? 18 : 0}px">${esc(l.h)}</div>`; return; }
    html += `<div class="line"><div class="row" style="align-items:flex-start"><div style="flex:1;min-width:0"><div class="f" data-say="${esc(l.f)}" style="cursor:pointer">${esc(l.f)}</div><div class="muted">${esc(l.e)}</div></div><button class="icon-btn" data-say-slow="${esc(l.f)}" aria-label="Listen slowly">🐢</button></div>
      <div class="gloss">${(l.g || []).map(g => `<span><b data-say="${esc(g[0])}" style="cursor:pointer">${esc(g[0])}</b> ${esc(g[1])} <button class="icon-btn" style="padding:0 6px;font-size:12px" data-trace="${esc(g[0])}" data-mean="${esc(g[1])}" aria-label="Write it">✎</button></span>`).join("")}</div>
      ${l.o ? `<div class="opts" style="margin-top:8px">${l.o.map((o, j) => `<div class="opt" style="min-height:0;padding:8px 12px;font-size:15px" data-say="${esc(o)}"><b>${"ABC"[j]}</b> ${esc(o)} <span class="muted small">· ${esc(l.oe[j])}</span></div>`).join("")}</div>` : ""}
      ${l.tip ? `<div class="tip">${esc(l.tip)}</div>` : ""}${l.ans ? `<div class="feedback ok" style="margin-top:8px;padding:8px 12px;font-size:15px">${esc(l.ans)}</div>` : ""}</div>`;
  });
  html += `</div>`;
  if (p.quiz || p.mcq || p.write) html += `<div class="card" style="margin-top:12px" id="pq"></div>`;
  html += `<div class="row" style="margin-top:14px"><span class="spacer"></span>${nx ? `<a class="btn primary" href="#paper/${nx.id}" id="pnext">Next: ${esc(nx.title)}</a>` : `<a class="btn primary" href="#paper" id="pnext">Finish</a>`}</div>`;
  app().innerHTML = html;
  $("#pnext").addEventListener("click", () => { S.paper[p.id] = 1; save(); });
  if (p.quiz){
    const q = p.quiz, box = $("#pq");
    box.innerHTML = `<div class="q">Your turn: 16 answers</div><p class="muted small">${esc(q.intro)}</p>` + q.rows.map((r, ri) => `<div class="sec">${esc(r[0])}</div>` + q.criteria.map((c, ci) => `<div class="row" style="padding:4px 0"><span style="flex:1">${ri * 4 + ci + 1}. ${esc(c)}</span><button class="btn small yn" data-r="${ri}" data-c="${ci}" data-v="1">OUI</button><button class="btn small yn" data-r="${ri}" data-c="${ci}" data-v="0">NON</button></div>`).join("")).join("") + `<div class="row" style="margin-top:12px"><span class="spacer"></span><button class="btn primary" id="qcheck">Check</button></div><div id="qres"></div>`;
    const pick = {};
    box.querySelectorAll(".yn").forEach(b => b.onclick = () => { const k = b.dataset.r + ":" + b.dataset.c; pick[k] = +b.dataset.v; box.querySelectorAll(`.yn[data-r="${b.dataset.r}"][data-c="${b.dataset.c}"]`).forEach(x => x.classList.toggle("primary", x === b)); });
    $("#qcheck", box).onclick = () => {
      let right = 0;
      box.querySelectorAll(".yn").forEach(b => { const v = q.rows[+b.dataset.r][1][+b.dataset.c]; b.classList.remove("primary"); b.style.background = ""; if (+b.dataset.v === v){ b.style.background = "var(--okbg)"; } const k = b.dataset.r + ":" + b.dataset.c; if (pick[k] === +b.dataset.v && +b.dataset.v !== v) b.style.background = "var(--badbg)"; });
      q.rows.forEach((r, ri) => r[1].forEach((v, ci) => { if (pick[ri + ":" + ci] === v) right++; }));
      $("#qres", box).innerHTML = `<div class="feedback ${right >= 12 ? "ok" : "meh"}"><b>${right}/16</b>Green shows the answer for each line. Go back up to the sentence that gives it if one surprised you.</div>`;
    };
  }
  if (p.mcq){
    const box = $("#pq"); let i = 0, right = 0;
    const ask = () => {
      if (i >= p.mcq.length){ box.innerHTML = `<div class="q">${right}/${p.mcq.length}</div><p class="muted">${p.id === "p6" ? "Remember: these questions are in my words, from a summary of the article." : "Each answer is marked under its sentence above."}</p><button class="btn" id="again">Try again</button>`; $("#again", box).onclick = () => { i = 0; right = 0; ask(); }; return; }
      const q = p.mcq[i];
      box.innerHTML = `<div class="step-label">Question ${i + 1} of ${p.mcq.length}</div><div id="sub"></div>`;
      renderQuestion($("#sub", box), {t:"mc", q:q.q, o:q.o, a:q.a, why:q.why}, res => { if (res === "ok") right++; i++; ask(); });
    };
    box.insertAdjacentHTML("afterbegin", ""); ask();
  }
  if (p.write) writeEx($("#pq"), {prompt:p.write.prompt, min:p.write.min, checks:[
    {label:"A greeting to Louisa", re:"(chère|salut|bonjour) louisa"}, {label:"Your opinion (à mon avis, je pense que)", re:"(à mon avis|selon moi|je pense que|je trouve que)"},
    {label:"An example from your life (par exemple)", re:"par exemple"}, {label:"A past tense (j'ai ..., j'étais ...)", re:"\\b(j'ai|j'étais|je suis allée?|j'avais)\\b"},
    {label:"A contrast (cependant, mais, pourtant)", re:"(cependant|pourtant|mais)"}, {label:"A closing question and goodbye", re:"(qu'en penses-tu|et toi|bises|à bientôt)"}]}, () => { S.paper[p.id] = 1; save(); location.hash = nx ? `#paper/${nx.id}` : "#paper"; });
}

// ---------- settings ----------
function settings(){
  const d = $("#setDlg");
  $("#rate").value = S.settings.rate; $("#theme").value = S.settings.theme;
  pickVoice();
  $("#voiceInfo").textContent = frVoice ? `French voice: ${frVoice.name}` : "No French voice found. On Android: Settings › Text-to-speech › Google › install French. Then reopen the app.";
  d.showModal();
}
function wireSettings(){
  $("#rate").oninput = e => { S.settings.rate = +e.target.value; save(); };
  $("#testVoice").onclick = () => say("Bonjour ! Je m'appelle Léa. Comment allez-vous ?");
  $("#theme").onchange = e => { S.settings.theme = e.target.value; save(); applyTheme(); if (pad) pad.draw(); };
  $("#backup").onclick = () => {
    const blob = new Blob([JSON.stringify(S)], {type:"application/json"});
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `francais-b1-progress-${new Date().toISOString().slice(0, 10)}.json`; a.click();
  };
  $("#restore").onchange = e => {
    const f = e.target.files[0]; if (!f) return;
    f.text().then(t => { try { const o = JSON.parse(t); if (!o || typeof o !== "object" || !o.done) throw 0; localStorage.setItem(KEY, JSON.stringify(o)); load(); route(); alert("Progress restored."); } catch(err){ alert("That file isn't a Français B1 backup."); } });
  };
  $("#reset").onclick = () => { if (confirm("Delete all your progress on this device?")){ localStorage.removeItem(KEY); load(); route(); $("#setDlg").close(); } };
}

// ---------- routing ----------
function route(){
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  const h = location.hash.replace(/^#/, "") || "home";
  const [a, b] = h.split("/");
  window.scrollTo(0, 0);
  if (a === "lesson") return lesson(b);
  if (a === "check") return checkpoint(b);
  if (a === "review") return review();
  if (a === "write") return notepad();
  if (a === "words") return words();
  if (a === "paper") return b ? paperPart(b) : paperList();
  return home();
}

load(); applyTheme();
if (window.matchMedia) matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => { applyTheme(); if (pad) pad.draw(); });
if ("speechSynthesis" in window){ pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
document.addEventListener("DOMContentLoaded", () => {
  wireSettings();
  $("#settingsBtn").onclick = settings;
  document.querySelectorAll("dialog [data-close]").forEach(b => b.onclick = () => b.closest("dialog").close());
  document.querySelectorAll(".nav [data-go]").forEach(b => b.onclick = () => { location.hash = "#" + b.dataset.go; });
  window.addEventListener("hashchange", route);
  route();
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
});
window.__fr = {check, norm, bare, S:() => S, SEQ, unitItems, itemById, wordQuestion, dueIds};
})();
