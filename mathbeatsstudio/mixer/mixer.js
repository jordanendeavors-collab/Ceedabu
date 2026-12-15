/* Math Beats Studio: mixer.js (added Dec 14, 2026)
   Page side of the video mixer. ffmpeg.wasm runs in a worker; videos are read straight from
   the phone (WORKERFS), so a 100 MB clip is never copied into the mixer's memory. */
import { FFmpeg } from "./vendor/index.js";
import * as M from "./mixer-core.js";

const $ = s => document.querySelector(s);
const VERSION = "1.0";
const CORE = new URL("./vendor/ffmpeg-core.js", import.meta.url).href;
const WASM = new URL("./vendor/ffmpeg-core.wasm", import.meta.url).href;

/* ---------- small helpers ---------- */
function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { } }
function mb(n) { return n >= 1048576 ? (n / 1048576).toFixed(n >= 104857600 ? 0 : 1) + " MB" : Math.max(1, Math.round(n / 1024)) + " KB"; }
function clock(s) {
  if (!isFinite(s) || s < 0) s = 0;
  const m = Math.floor(s / 60), r = Math.round(s - m * 60);
  return r === 60 ? (m + 1) + ":00" : m + ":" + String(r).padStart(2, "0");
}
function esc(t) { return String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
function safeName(t) { return (String(t || "").replace(/[\\/:*?"<>|]+/g, " ").replace(/\s+/g, " ").trim() || "Mixed video"); }
const logLines = [];
function addLog(t) {
  logLines.push(t);
  if (logLines.length > 600) logLines.splice(0, logLines.length - 600);
  const el = $("#log");
  if (el && el.closest("details").open) el.textContent = logLines.join("\n");
}
$("#log").closest("details").addEventListener("toggle", () => { $("#log").textContent = logLines.join("\n"); });

/* ---------- theme: light by default, saved on this phone ---------- */
function setTheme(dark) {
  document.body.classList.toggle("dark", dark);
  $("#th").textContent = dark ? "Light" : "Dark";
  const m = document.querySelector('meta[name="theme-color"]');
  if (m) m.content = dark ? "#0a1424" : "#f4f6fa";
}
setTheme(lsGet("mbsMixTheme") === "dark");
$("#th").onclick = () => { const d = !document.body.classList.contains("dark"); setTheme(d); lsSet("mbsMixTheme", d ? "dark" : "light"); };

/* ---------- offline: keep the page and engine on the phone after the first visit ---------- */
if ("serviceWorker" in navigator) {
  try {
    navigator.serviceWorker.register("./sw.js").then(() => { $("#swTx").textContent = ""; }).catch(() => { });
  } catch (e) { }
}

/* ---------- clips ---------- */
let clips = []; // {id,file,name,size,duration,width,height,start,end,thumb}
let nextId = 1;

function readMeta(file) {
  return new Promise(resolve => {
    const v = document.createElement("video");
    const url = URL.createObjectURL(file);
    let done = false;
    const finish = r => { if (done) return; done = true; try { v.removeAttribute("src"); v.load(); } catch (e) { } URL.revokeObjectURL(url); resolve(r); };
    v.muted = true; v.playsInline = true; v.preload = "metadata";
    v.onloadedmetadata = () => {
      const meta = { duration: isFinite(v.duration) ? v.duration : 0, width: v.videoWidth, height: v.videoHeight, thumb: "" };
      const grab = () => {
        try {
          const c = document.createElement("canvas"); c.width = 152; c.height = 88;
          const g = c.getContext("2d"); const r = Math.max(152 / (v.videoWidth || 152), 88 / (v.videoHeight || 88));
          const w = (v.videoWidth || 152) * r, h = (v.videoHeight || 88) * r;
          g.drawImage(v, (152 - w) / 2, (88 - h) / 2, w, h);
          meta.thumb = c.toDataURL("image/jpeg", 0.7);
        } catch (e) { }
        finish(meta);
      };
      v.onseeked = grab;
      try { v.currentTime = Math.min(1, (meta.duration || 2) / 3); } catch (e) { finish(meta); }
      setTimeout(() => finish(meta), 4000);
    };
    v.onerror = () => finish({ duration: 0, width: 0, height: 0, thumb: "" });
    setTimeout(() => finish({ duration: 0, width: 0, height: 0, thumb: "" }), 15000);
    v.src = url;
  });
}

async function addFiles(list) {
  const files = Array.from(list || []).filter(f => /^video\//.test(f.type) || /\.(mp4|mov|m4v|webm|mkv|3gp)$/i.test(f.name));
  if (!files.length) return;
  for (const f of files) {
    const c = { id: nextId++, file: f, name: f.name, size: f.size, duration: 0, width: 0, height: 0, start: 0, end: 0, thumb: "" };
    clips.push(c); render();
    Object.assign(c, await readMeta(f), { read: true });
    render();
  }
}

function render() {
  const ol = $("#clips");
  ol.innerHTML = clips.map((c, i) => `
  <li class="clip" data-id="${c.id}">
    <div class="no">${i + 1}</div>
    <div class="th" style="${c.thumb ? `background-image:url(${c.thumb})` : ""}">${c.thumb ? "" : "&#9654;"}</div>
    <div><div class="nm">${esc(c.name)}</div>
      <div class="meta">${c.duration ? clock(M.usedLength(c)) : (c.read ? "no preview on this device, the mixer still reads it" : "reading")}${c.width ? " &middot; " + c.width + "&times;" + c.height : ""} &middot; ${mb(c.size)}${(+c.start || +c.end) ? " &middot; trimmed" : ""}</div></div>
    <div class="ctl">
      <button data-a="up" ${i === 0 ? "disabled" : ""} aria-label="Move ${esc(c.name)} up">&uarr; Up</button>
      <button data-a="down" ${i === clips.length - 1 ? "disabled" : ""} aria-label="Move ${esc(c.name)} down">&darr; Down</button>
      <button data-a="trim" aria-expanded="false">Trim</button>
      <span class="sp"></span>
      <button data-a="del" aria-label="Take ${esc(c.name)} out">Take out</button>
    </div>
    <div class="trim">
      <label class="k">Start at (seconds)<input type="number" min="0" step="0.1" data-f="start" value="${+c.start || 0}"></label>
      <label class="k">End at (seconds, 0 = end)<input type="number" min="0" step="0.1" data-f="end" value="${+c.end || 0}"></label>
    </div>
  </li>`).join("");
  const n = clips.length;
  $("#listCtl").classList.toggle("hide", n < 2);
  const job = $("#job").value;
  const fade = job === "fade" ? +$("#fade").value : 0;
  const ready = clips.filter(c => c.duration > 0);
  if (!n) $("#sum").innerHTML = "";
  else {
    const total = job === "shrink" ? ready.reduce((s, c) => s + M.usedLength(c), 0) : M.totalLength(ready, fade);
    const bytes = clips.reduce((s, c) => s + c.size, 0);
    let t = `<b>${n}</b> video${n > 1 ? "s" : ""}, ${mb(bytes)} in all. Finished length about <b>${clock(total)}</b>.`;
    if (ready.length < n && clips.every(c => c.read)) t += ` That length leaves out ${n - ready.length === 1 ? "the clip" : "the clips"} with no preview; the finished video still has ${n - ready.length === 1 ? "it" : "them"}.`;
    if (job === "fade" && ready.length > 1 && M.safeFade(ready, fade) < fade - 0.01) t += " The fade is shortened to fit your shortest clip.";
    if (bytes > 250 * 1048576 && !$("#safe").checked && job !== "quick") t += `<div class="warn">That's a big job for a phone. If it stops partway, turn on Safe mode or pick a smaller picture size.</div>`;
    $("#sum").innerHTML = t;
  }
  $("#goBtn").disabled = !n || busy || (job !== "shrink" && n < 2);
  $("#goBtn").textContent = job === "shrink" ? (n > 1 ? `Shrink ${n} videos` : "Shrink video") : "Make video";
}

$("#clips").addEventListener("click", e => {
  const b = e.target.closest("button[data-a]"); if (!b || busy) return;
  const li = b.closest(".clip"); const i = clips.findIndex(c => c.id === +li.dataset.id); if (i < 0) return;
  const a = b.dataset.a;
  if (a === "up" && i > 0) [clips[i - 1], clips[i]] = [clips[i], clips[i - 1]];
  else if (a === "down" && i < clips.length - 1) [clips[i + 1], clips[i]] = [clips[i], clips[i + 1]];
  else if (a === "del") clips.splice(i, 1);
  else if (a === "trim") { li.classList.toggle("open"); b.setAttribute("aria-expanded", li.classList.contains("open")); return; }
  render();
});
$("#clips").addEventListener("change", e => {
  const inp = e.target.closest("input[data-f]"); if (!inp) return;
  const li = inp.closest(".clip"); const c = clips.find(x => x.id === +li.dataset.id); if (!c) return;
  let v = Math.max(0, parseFloat(inp.value) || 0);
  if (c.duration && v > c.duration) v = c.duration;
  c[inp.dataset.f] = v;
  if (c.end && c.end <= c.start) c.end = 0;
  render();
  const again = $(`.clip[data-id="${c.id}"]`); if (again) again.classList.add("open");
});

$("#addBtn").onclick = () => $("#pick").click();
$("#pick").onchange = e => { addFiles(e.target.files); e.target.value = ""; };
$("#sortBtn").onclick = () => { clips.sort((a, b) => M.byName(a.name, b.name)); render(); };
$("#clearBtn").onclick = () => { if (!busy && confirm("Take all the videos off the list? Your files on the phone stay as they are.")) { clips = []; render(); } };
const drop = $("#drop");
["dragenter", "dragover"].forEach(t => drop.addEventListener(t, e => { e.preventDefault(); drop.classList.add("over"); }));
["dragleave", "drop"].forEach(t => drop.addEventListener(t, e => { e.preventDefault(); drop.classList.remove("over"); }));
drop.addEventListener("drop", e => addFiles(e.dataTransfer.files));

/* ---------- settings ---------- */
const HINTS = {
  fade: "Each clip blends into the next. Sound crossfades too.",
  cut: "Clips play one after another with no blend. Still re-made at one size, so mixed clips work.",
  quick: "Fastest and keeps full quality, but only for clips made the same way (same camera or app, same size). No fades, no trims. The finished file is as big as all the clips added up.",
  shrink: "Makes a smaller copy of each video. Good for sending, or for Drive and the chat, which take files up to about 10 MB."
};
function syncJob() {
  const job = $("#job").value;
  $("#fadeBox").classList.toggle("hide", job !== "fade");
  $("#styleBox").classList.toggle("hide", job !== "fade");
  $("#encBox").classList.toggle("hide", job === "quick");
  $("#encBox2").classList.toggle("hide", job === "quick");
  $("#safeBox").classList.toggle("hide", job === "shrink");
  $("#jobHint").textContent = HINTS[job];
  const nm = $("#outName");
  if (job === "shrink" && nm.value === "Math Beats loops joined") nm.closest("label").classList.add("hide");
  else nm.closest("label").classList.remove("hide");
  render();
}
["job", "fade", "safe"].forEach(id => $("#" + id).addEventListener("change", syncJob));
const saved = (() => { try { return JSON.parse(lsGet("mbsMixSettings") || "{}"); } catch (e) { return {}; } })();
["job", "fade", "trans", "size", "quality", "speed"].forEach(id => { if (saved[id]) $("#" + id).value = saved[id]; });
if (saved.fit) $("#fit").checked = true;
if (saved.fitMB) $("#fitMB").value = saved.fitMB;
function saveSettings() {
  const s = {}; ["job", "fade", "trans", "size", "quality", "speed", "fitMB"].forEach(id => s[id] = $("#" + id).value); s.fit = $("#fit").checked;
  lsSet("mbsMixSettings", JSON.stringify(s));
}
syncJob();

/* ---------- the engine ---------- */
let ff = null, busy = false, stopAsked = false, collect = null, onTime = null;
async function engine() {
  if (ff && ff.loaded) return ff;
  ff = new FFmpeg();
  ff.on("log", ({ message }) => {
    addLog(message);
    if (collect) collect.push(message);
    if (onTime) { const t = M.parseTime(message); if (t >= 0) onTime(t); }
  });
  await ff.load({ coreURL: CORE, wasmURL: WASM });
  return ff;
}
function resetEngine() { try { if (ff) ff.terminate(); } catch (e) { } ff = null; }

async function run(args) {
  addLog("$ ffmpeg " + args.join(" "));
  const code = await ff.exec(args);
  if (stopAsked) throw new Error("stopped");
  if (code !== 0) {
    const tail = logLines.slice(-8).join(" ").toLowerCase();
    if (/memory|oom|cannot enlarge/.test(tail)) throw new Error("memory");
    throw new Error("ffmpeg " + code);
  }
}
async function probe(path) {
  collect = [];
  try { await ff.exec(["-hide_banner", "-i", path]); } catch (e) { }
  const txt = collect.join("\n"); collect = null;
  return Object.assign(M.parseProbe(txt), M.codecsFromProbe(txt));
}

/* ---------- progress ---------- */
let t0 = 0;
function showStep(text, frac, detail) {
  $("#stepTx").textContent = text;
  const f = Math.max(0, Math.min(1, frac || 0));
  $("#bar").style.width = (f * 100).toFixed(1) + "%";
  let d = Math.round(f * 100) + "%";
  const el = (performance.now() - t0) / 1000;
  if (f > 0.03 && f < 1) d += ` · about ${clock(el / f - el)} left`;
  $("#detailTx").textContent = detail ? d + " · " + detail : d;
}

/* ---------- results ---------- */
const made = [];
function showResult(bytes, name, seconds) {
  const file = new File([bytes], name, { type: "video/mp4" });
  const url = URL.createObjectURL(file);
  made.push(url);
  const box = document.createElement("div");
  box.className = "out";
  box.innerHTML = `<div><b>${esc(name)}</b></div><div class="hint">${mb(file.size)}${seconds ? " · " + clock(seconds) : ""}</div>
    <video controls playsinline preload="metadata" src="${url}"></video>
    <div class="row" style="margin-top:8px">
      <button class="pri" data-share>Save or share</button>
      <a class="btn" href="${url}" download="${esc(name)}">Download</a>
    </div>`;
  box.querySelector("[data-share]").onclick = async () => {
    try {
      if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: name }); return; }
    } catch (e) { if (e && e.name === "AbortError") return; }
    box.querySelector("a.btn").click();
  };
  $("#outs").prepend(box);
}
function say(html, good) { $("#msg").innerHTML = html ? `<div class="warn${good ? " good" : ""}">${html}</div>` : ""; }

/* ---------- the job ---------- */
let wake = null;
async function holdScreen() { try { if (navigator.wakeLock) wake = await navigator.wakeLock.request("screen"); } catch (e) { } }
function freeScreen() { try { if (wake) wake.release(); } catch (e) { } wake = null; }

$("#stopBtn").onclick = () => { stopAsked = true; $("#stepTx").textContent = "Stopping"; resetEngine(); };

$("#goBtn").onclick = async () => {
  if (busy || !clips.length) return;
  saveSettings();
  const job = $("#job").value;
  const o = {
    size: $("#size").value, quality: $("#quality").value, speed: $("#speed").value, fps: 30,
    fade: job === "fade" ? +$("#fade").value : 0, transition: $("#trans").value,
    targetMB: $("#fit").checked ? Math.max(1, +$("#fitMB").value || 10) : 0
  };
  const safe = $("#safe").checked && job !== "shrink" && job !== "quick";
  const outName = safeName($("#outName").value) + ".mp4";
  busy = true; stopAsked = false; t0 = performance.now();
  $("#run").classList.remove("hide"); $("#stopBtn").classList.remove("hide"); say(""); render();
  await holdScreen();
  let mounted = false;
  try {
    showStep("Loading the mixer engine (first time downloads about 31 MB)", 0.01);
    await engine();
    if (stopAsked) throw new Error("stopped");
    showStep("Reading your videos", 0.02);
    // read the clips where they sit: named c0, c1 ... so odd file names never trip ffmpeg
    const ext = f => (/\.([a-z0-9]{2,4})$/i.exec(f.name) || [, "mp4"])[1].toLowerCase();
    const work = clips.map((c, i) => ({ ...c, file: new File([c.file], `c${i}.${ext(c.file)}`, { type: c.file.type }) }));
    try { await ff.createDir("/in"); } catch (e) { }
    await ff.mount("WORKERFS", { files: work.map(c => c.file) }, "/in");
    mounted = true;
    const paths = work.map(c => "/in/" + c.file.name);
    for (let i = 0; i < work.length; i++) {
      const p = await probe(paths[i]);
      if (stopAsked) throw new Error("stopped");
      if (!p.hasVideo) throw new Error(`no-video:${work[i].name}`);
      Object.assign(work[i], { duration: p.duration || work[i].duration, hasAudio: p.hasAudio, vcodec: p.vcodec, acodec: p.acodec, width: p.width || work[i].width, height: p.height || work[i].height });
      if (work[i].end && work[i].end >= work[i].duration) work[i].end = 0;
      if (!clips[i].duration && work[i].duration) Object.assign(clips[i], { duration: work[i].duration, width: work[i].width, height: work[i].height });
    }
    render();

    if (job === "shrink") {
      const total = work.reduce((s, c) => s + M.usedLength(c), 0);
      let done = 0;
      for (let i = 0; i < work.length; i++) {
        const c = work[i], len = M.usedLength(c), base = done;
        onTime = t => showStep(`Shrinking ${i + 1} of ${work.length}: ${c.name}`, (base + Math.min(t, len)) / total);
        showStep(`Shrinking ${i + 1} of ${work.length}: ${c.name}`, base / total);
        await run(M.buildShrinkArgs(c, paths[i], o, "/s.mp4"));
        const data = await ff.readFile("/s.mp4");
        await ff.deleteFile("/s.mp4");
        showResult(data, safeName(c.name.replace(/\.[^.]+$/, "")) + " small.mp4", len);
        done += len;
      }
    } else if (job === "quick") {
      if (!M.canQuickJoin(work)) {
        throw new Error("quick-mismatch");
      }
      showStep("Joining (no re-encode)", 0.1);
      await ff.writeFile("/list.txt", new TextEncoder().encode(M.buildCopyListText(paths)));
      const total = work.reduce((s, c) => s + c.duration, 0);
      onTime = t => showStep("Joining (no re-encode)", t / total);
      await run(M.buildCopyArgs("/list.txt", "/out.mp4"));
      const data = await ff.readFile("/out.mp4");
      await ff.deleteFile("/out.mp4");
      showResult(data, outName, total);
    } else {
      let srcPaths = paths, srcClips = work;
      const total = M.totalLength(work, o.fade);
      if (safe) {
        // step one: a small copy of each clip, step two: join the small copies
        const sum = work.reduce((s, c) => s + M.usedLength(c), 0);
        const weight = sum / (sum + total);
        let done = 0; srcPaths = []; srcClips = [];
        const mid = Object.assign({}, o, { targetMB: 0, quality: "best", fade: 0 });
        for (let i = 0; i < work.length; i++) {
          const c = work[i], len = M.usedLength(c), base = done;
          onTime = t => showStep(`Safe mode, step 1: shrinking clip ${i + 1} of ${work.length}`, weight * (base + Math.min(t, len)) / sum);
          await run(M.buildShrinkArgs(c, paths[i], mid, `/w${i}.mp4`));
          srcPaths.push(`/w${i}.mp4`);
          srcClips.push({ name: c.name, duration: len, start: 0, end: 0, hasAudio: true });
          done += len;
        }
        onTime = t => showStep("Safe mode, step 2: joining", weight + (1 - weight) * t / total);
      } else {
        onTime = t => showStep(o.fade ? "Joining with crossfades" : "Joining", t / total);
      }
      showStep(o.fade ? "Joining with crossfades" : "Joining", safe ? 0.5 : 0.03, "the first seconds take longest");
      await run(M.buildJoinArgs(srcClips, srcPaths, o, "/out.mp4"));
      for (const p of srcPaths) if (p.startsWith("/w")) { try { await ff.deleteFile(p); } catch (e) { } }
      const data = await ff.readFile("/out.mp4");
      await ff.deleteFile("/out.mp4");
      showResult(data, outName, total);
    }
    onTime = null;
    const secs = (performance.now() - t0) / 1000;
    showStep("Done", 1, "took " + clock(secs));
    say(`Done in ${clock(secs)}. Tap <b>Save or share</b>, then <b>Save Video</b> to put it in Photos, or <b>Save to Files</b> for Drive.`, true);
  } catch (e) {
    onTime = null;
    const m = String(e && e.message || e);
    addLog("! " + m);
    if (m === "stopped" || stopAsked) { say("Stopped. Nothing was changed on your phone."); }
    else if (m === "quick-mismatch") say("These clips weren't all made the same way (size, sound or format differ), or one is trimmed, so Quick join can't stick them together. Pick <b>Join with straight cuts</b> instead.");
    else if (m.startsWith("no-video:")) say(`I couldn't find a picture in <b>${esc(m.slice(9))}</b>. Is it an audio file?`);
    else {
      resetEngine();
      say(`The mixer stopped before finishing. On a phone that usually means it ran out of memory. Try these, one at a time:<br>1. Turn on <b>Safe mode</b>.<br>2. Pick a smaller picture size, like 480p.<br>3. Close other apps and tabs, then try again.<br>4. Join fewer clips at once, then join the results.<br><span class="hint">Mixer note: ${esc(m)}</span>`);
    }
  } finally {
    if (mounted && ff) { try { await ff.unmount("/in"); } catch (e) { } }
    busy = false; stopAsked = false;
    freeScreen();
    $("#stopBtn").classList.add("hide");
    if ($("#stepTx").textContent !== "Done") $("#run").classList.add("hide");
    render();
  }
};

window.addEventListener("beforeunload", e => { if (busy) { e.preventDefault(); e.returnValue = ""; } });
window.__mixer = { version: VERSION, get clips() { return clips; }, addFiles };

// Test mode for checking the mixer without picking files: open /mixer/?selftest
if (/[?&]selftest\b/.test(location.search)) {
  (async () => {
    const names = ["Math Beats Studio loop (2).mp4", "Math Beats Studio loop.mp4", "Math Beats Studio loop (1).mp4"];
    const files = [];
    for (const n of names) {
      try {
        const r = await fetch("./test/" + encodeURIComponent(n));
        if (r.ok) files.push(new File([await r.blob()], n, { type: "video/mp4" }));
      } catch (e) { addLog("selftest: could not load " + n); }
    }
    addLog("selftest: loaded " + files.length + " test clips");
    await addFiles(files);
  })();
}
