/* Math Beats Studio: mixer-core.js (added Dec 14, 2026)
   The parts of the video mixer that decide what ffmpeg is asked to do.
   Plain functions with no page code, so the same file runs in the browser and in tests. */

export const SIZES = {
  "1080": [1920, 1080],
  "720": [1280, 720],
  "540": [960, 540],
  "480": [854, 480],
  "360": [640, 360]
};

export const QUALITY = { small: 30, balanced: 26, best: 22 };

/* Name order with numbers read as numbers, and "loop" before "loop (1)". */
export function nameKey(name) {
  return String(name || "").replace(/\.[^.]+$/, "").trim().toLowerCase();
}
export function byName(a, b) {
  return nameKey(a).localeCompare(nameKey(b), undefined, { numeric: true, sensitivity: "base" });
}

/* Read what ffmpeg prints for "-i file": length, picture size, frame rate, sound. */
export function parseProbe(log) {
  const out = { duration: 0, width: 0, height: 0, fps: 0, hasVideo: false, hasAudio: false, rotate: 0 };
  const d = /Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)/.exec(log);
  if (d) out.duration = (+d[1]) * 3600 + (+d[2]) * 60 + parseFloat(d[3]);
  const v = /Stream #\d+:\d+[^\n]*Video:[^\n]*/.exec(log);
  if (v) {
    out.hasVideo = true;
    const s = /,\s*(\d{2,5})x(\d{2,5})[\s,\[]/.exec(v[0]);
    if (s) { out.width = +s[1]; out.height = +s[2]; }
    const f = /([\d.]+)\s*fps/.exec(v[0]) || /([\d.]+)\s*tbr/.exec(v[0]);
    if (f) out.fps = parseFloat(f[1]);
  }
  const r = /rotate\s*:\s*(-?\d+)/.exec(log) || /rotation of (-?[\d.]+) degrees/.exec(log);
  if (r) out.rotate = Math.round(parseFloat(r[1]));
  if (Math.abs(out.rotate) === 90 || Math.abs(out.rotate) === 270) {
    const w = out.width; out.width = out.height; out.height = w;
  }
  out.hasAudio = /Stream #\d+:\d+[^\n]*Audio:/.test(log);
  return out;
}

/* Seconds of a clip that are used, after its start and end trims. */
export function usedLength(c) {
  const start = Math.max(0, +c.start || 0);
  let end = +c.end || 0;
  if (!end || end > c.duration) end = c.duration;
  return Math.max(0, end - start);
}

function inputArgs(c, path) {
  const a = [];
  const start = Math.max(0, +c.start || 0);
  if (start > 0) a.push("-ss", start.toFixed(3));
  const len = usedLength(c);
  if ((+c.end || 0) > 0 && (+c.end) < c.duration) a.push("-t", len.toFixed(3));
  a.push("-i", path);
  return a;
}

function encodeArgs(o, total) {
  const a = ["-c:v", "libx264", "-preset", o.speed === "fast" ? "ultrafast" : "veryfast", "-pix_fmt", "yuv420p"];
  const audioK = o.targetMB ? 96 : 128;
  if (o.targetMB && total > 0) {
    // leave 4 percent for the file's own overhead
    const kbps = Math.max(150, Math.floor((o.targetMB * 8192 * 0.96) / total - audioK));
    a.push("-b:v", kbps + "k", "-maxrate", Math.floor(kbps * 1.5) + "k", "-bufsize", (kbps * 2) + "k");
  } else {
    a.push("-crf", String(QUALITY[o.quality] || 26));
  }
  a.push("-c:a", "aac", "-b:a", audioK + "k", "-ar", "48000", "-ac", "2", "-movflags", "+faststart");
  return a;
}

function videoChain(i, o) {
  const [W, H] = SIZES[o.size] || SIZES["540"];
  return `[${i}:v]scale=${W}:${H}:force_original_aspect_ratio=decrease,pad=${W}:${H}:(ow-iw)/2:(oh-ih)/2:color=black,setsar=1,fps=${o.fps || 30},format=yuv420p,settb=AVTB[v${i}]`;
}

function audioChain(i, c) {
  const len = usedLength(c).toFixed(3);
  if (!c.hasAudio) return `anullsrc=r=48000:cl=stereo,atrim=duration=${len}[a${i}]`;
  // pad short sound and cut long sound so picture and sound stay the same length
  return `[${i}:a]aresample=48000:async=1,aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo,apad,atrim=duration=${len},asetpts=PTS-STARTPTS[a${i}]`;
}

/* Fade between clips, never longer than a third of the shortest clip. */
export function safeFade(clips, fade) {
  if (!(fade > 0) || clips.length < 2) return 0;
  const shortest = Math.min(...clips.map(usedLength));
  return Math.max(0, Math.min(fade, shortest / 3));
}

export function totalLength(clips, fade) {
  const f = safeFade(clips, fade);
  return clips.reduce((s, c) => s + usedLength(c), 0) - f * Math.max(0, clips.length - 1);
}

/* One pass: every clip in, one finished video out. paths[i] is clip i's file. */
export function buildJoinArgs(clips, paths, o, outPath) {
  const args = ["-hide_banner", "-y"];
  clips.forEach((c, i) => args.push(...inputArgs(c, paths[i])));
  const parts = [];
  clips.forEach((c, i) => { parts.push(videoChain(i, o)); parts.push(audioChain(i, c)); });
  const n = clips.length;
  const f = safeFade(clips, o.fade);
  if (n === 1) {
    parts.push("[v0]null[vout]", "[a0]anull[aout]");
  } else if (f > 0) {
    let vPrev = "v0", aPrev = "a0", offset = 0;
    for (let i = 1; i < n; i++) {
      offset += usedLength(clips[i - 1]) - f;
      const vo = i === n - 1 ? "vout" : `vx${i}`;
      const ao = i === n - 1 ? "aout" : `ax${i}`;
      parts.push(`[${vPrev}][v${i}]xfade=transition=${o.transition || "fade"}:duration=${f.toFixed(3)}:offset=${offset.toFixed(3)}[${vo}]`);
      parts.push(`[${aPrev}][a${i}]acrossfade=d=${f.toFixed(3)}:c1=tri:c2=tri[${ao}]`);
      vPrev = vo; aPrev = ao;
    }
  } else {
    const ins = clips.map((c, i) => `[v${i}][a${i}]`).join("");
    parts.push(`${ins}concat=n=${n}:v=1:a=1[vout][aout]`);
  }
  args.push("-filter_complex", parts.join(";"), "-map", "[vout]", "-map", "[aout]");
  args.push(...encodeArgs(o, totalLength(clips, o.fade)));
  args.push(outPath);
  return args;
}

/* Shrink one clip on its own (also step one of Safe mode). */
export function buildShrinkArgs(clip, path, o, outPath) {
  return buildJoinArgs([clip], [path], Object.assign({}, o, { fade: 0 }), outPath);
}

/* Quick join: no fade, no re-encode. Only works when the clips were made the same way. */
export function buildCopyListText(paths) {
  return paths.map(p => `file '${p.replace(/'/g, "'\\''")}'`).join("\n") + "\n";
}
export function buildCopyArgs(listPath, outPath) {
  return ["-hide_banner", "-y", "-f", "concat", "-safe", "0", "-i", listPath, "-c", "copy", "-movflags", "+faststart", outPath];
}

/* Rough check before Quick join: same picture size and same kind of sound. */
export function canQuickJoin(clips) {
  if (clips.length < 2) return false;
  const k = c => [c.width, c.height, c.hasAudio, c.vcodec || "", c.acodec || ""].join("|");
  return clips.every(c => k(c) === k(clips[0]) && !(+c.start) && !(+c.end));
}

/* "time=00:01:02.50" in ffmpeg's log, in seconds. */
export function parseTime(line) {
  const m = /time=\s*(-?)(\d+):(\d+):(\d+(?:\.\d+)?)/.exec(line);
  if (!m || m[1]) return -1;
  return (+m[2]) * 3600 + (+m[3]) * 60 + parseFloat(m[4]);
}

export function codecsFromProbe(log) {
  const v = /Video:\s*([a-z0-9_]+)/i.exec(log);
  const a = /Audio:\s*([a-z0-9_]+)/i.exec(log);
  return { vcodec: v ? v[1] : "", acodec: a ? a[1] : "" };
}
