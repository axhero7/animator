// The canvas animation loop. The renderer is kept out of Lustre's virtual DOM:
// Gleam computes the full curve of every path once (whenever the code or
// `shape_slider` changes) and pushes it here via `setDrawing`. A single
// requestAnimationFrame loop owns the clock and, each frame, reveals a growing
// prefix of the precomputed points straight to the 2D context. So per frame
// there is no geometry work and no vdom diffing — just canvas strokes — which
// is what lets many paths animate at high frames per second.
//
// Values cross the Gleam/JS boundary directly — no JSON: a Gleam record arrives
// as an object with named fields, and a Gleam list is iterable.


let canvas = null;
let ctx = null;
let attachedCanvas = null;
// { paths: [{ pts: Float64Array [x0,y0,...], thickness, color, start, end }] }
let drawing = null;
let rate = 1; // a multiple of normal speed; negative plays the drawing backward
let clock = 0; // the drawing's time, in tenths of a second, in [0, endClock]
let lastTs = 0;
let running = false;
let framesWithoutCanvas = 0;

// Kaleidoscope & Coordinate Lab state
let symmetryFolds = 1;
let symmetryMirror = false;
let glowEnabled = false;
let gridEnabled = false;
let hoverWorld = null;
let pinnedWorld = null;

// Callbacks back into Lustre
let timeCallback = null;
let lastTimeReportTs = 0;
let lastReportedClock = -1;
let lastReportedEnd = -1;
let pointerMoveCallback = null;
let pointerClickCallback = null;

const TENTHS_PER_SECOND = 10;
// How many frames (about 10 seconds' worth) to wait for the canvas to appear
// before reporting that it hasn't.
const MAX_FRAMES_WITHOUT_CANVAS = 600;

// Replace the drawing being animated. `pathList` is the List(RenderPath) built
// by render.gleam; each path's points are packed into a flat Float64Array so
// the per-frame draw loop touches only contiguous numbers.
export function setDrawing(pathList) {
  const paths = [];
  for (const p of pathList) {
    const flat = [];
    for (const q of p.points) flat.push(q.x, q.y);
    paths.push({
      pts: new Float64Array(flat),
      thickness: p.thickness,
      color: p.color,
      start: p.start,
      end: p.end,
    });
  }
  // Keep the current clock across drawing swaps: dragging the shape slider on an
  // already-finished drawing shows the new shape complete, rather than restarting.
  // `endClock` is the moment the last path finishes drawing, past which the frame
  // loop holds time still (see frame).
  drawing = { paths, endClock: drawingEndClock(paths) };
  clock = clamp(clock, 0, drawing.endClock);
  reportTime(performance.now(), true);
  if (!running) {
    running = true;
    lastTs = performance.now();
    requestAnimationFrame(frame);
  }
}

// The clock at which every path has fully drawn — the largest per-path finish
// time (u = 1). A path finishes at its `end` time, or right at `start` when it
// has no positive duration (end ≤ start, an instant path). An empty drawing
// has nothing to finish, so time runs on unbounded (Infinity).
function drawingEndClock(paths) {
  let end = Infinity;
  for (const p of paths) {
    const finish = Math.max(p.start, p.end);
    end = end === Infinity ? finish : Math.max(end, finish);
  }
  return end;
}

export function setSpeed(r) {
  rate = r;
}

// Jump the animation back to the start (empty canvas).
export function resetClock() {
  clock = 0;
  reportTime(performance.now(), true);
}

// Jump the animation clock to an explicit time in tenths of a second.
export function setClock(t) {
  const limit = drawing ? drawing.endClock : Infinity;
  clock = clamp(t, 0, limit);
  reportTime(performance.now(), true);
}

export function setSymmetry(folds, mirror) {
  symmetryFolds = Math.max(1, Math.min(12, Math.round(folds)));
  symmetryMirror = Boolean(mirror);
}

export function setGlow(enabled) {
  glowEnabled = Boolean(enabled);
}

export function setGrid(enabled) {
  gridEnabled = Boolean(enabled);
  if (!gridEnabled) pinnedWorld = null;
}

export function onTimeUpdate(cb) {
  timeCallback = cb;
  if (drawing) reportTime(performance.now(), true);
}

export function onPointerUpdate(onMove, onClick) {
  pointerMoveCallback = onMove;
  pointerClickCallback = onClick;
}

function reportTime(ts, force = false) {
  if (!timeCallback || !drawing) return;
  const end = Number.isFinite(drawing.endClock) ? drawing.endClock : 0;
  const cur = Number.isFinite(drawing.endClock) ? clamp(clock, 0, end) : 0;
  const roundedCur = Math.round(cur * 10) / 10;
  const roundedEnd = Math.round(end * 10) / 10;
  if (
    !force &&
    (ts - lastTimeReportTs < 50 ||
      (roundedCur === lastReportedClock && roundedEnd === lastReportedEnd))
  ) {
    return;
  }
  lastTimeReportTs = ts;
  lastReportedClock = roundedCur;
  lastReportedEnd = roundedEnd;
  timeCallback(roundedCur, roundedEnd);
}

function frame(ts) {
  // Cap dt so a backgrounded/paused tab can't jump the clock far ahead.
  const dt = Math.min((ts - lastTs) / 1000, 0.1);
  lastTs = ts;
  // The clock runs forward, each path drawing in over its window and then
  // staying; there is no loop back to an empty canvas. It is bounded at both
  // ends: reverse rewinds only as far as the start (0), and forward stops the
  // instant the last path has fully drawn (endClock), so time never runs on past
  // a finished drawing.
  clock += dt * rate * TENTHS_PER_SECOND;
  clock = clamp(clock, 0, drawing.endClock);
  render();
  reportTime(ts);
  requestAnimationFrame(frame);
}

// Match the backing store to the element's CSS size (× device pixel ratio) so
// the drawing stays crisp; only touched when the size actually changes.
function ensureSize() {
  const dpr = window.devicePixelRatio || 1;
  const w = Math.round(canvas.clientWidth * dpr);
  const h = Math.round(canvas.clientHeight * dpr);
  if (w > 0 && h > 0 && (canvas.width !== w || canvas.height !== h)) {
    canvas.width = w;
    canvas.height = h;
  }
}

function clientToWorld(el, clientX, clientY) {
  const rect = el.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return null;
  const x = clamp(Math.round(((clientX - rect.left) / rect.width - 0.5) * 1000), -500, 500);
  const y = clamp(Math.round(((clientY - rect.top) / rect.height - 0.5) * 1000), -500, 500);
  return { x, y };
}

function attachPointerListeners(el) {
  if (attachedCanvas === el) return;
  attachedCanvas = el;
  el.addEventListener("pointermove", (e) => {
    const pt = clientToWorld(el, e.clientX, e.clientY);
    if (!pt) return;
    hoverWorld = pt;
    if (pointerMoveCallback) pointerMoveCallback(pt.x, pt.y, true);
  });
  el.addEventListener("pointerleave", () => {
    hoverWorld = null;
    if (pointerMoveCallback) pointerMoveCallback(0, 0, false);
  });
  el.addEventListener("click", (e) => {
    const pt = clientToWorld(el, e.clientX, e.clientY);
    if (!pt) return;
    pinnedWorld = pt;
    if (pointerClickCallback) pointerClickCallback(pt.x, pt.y);
  });
}

// Find the page's canvas, which Lustre can add to the page after the first drawing
// arrives. Returns whether it is there.
function findCanvas() {
  const el = document.getElementById("animation-canvas");
  if (!el) {
    framesWithoutCanvas += 1;
    if (framesWithoutCanvas === MAX_FRAMES_WITHOUT_CANVAS) {
      console.error('The page has no <canvas id="animation-canvas"> element to draw on.');
    }
    return false;
  }
  if (el !== canvas) {
    canvas = el;
    ctx = canvas.getContext("2d");
  }
  attachPointerListeners(el);
  return true;
}

function render() {
  if (!findCanvas()) return;
  ensureSize();
  const w = canvas.width;
  const h = canvas.height;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, w, h);
  // Draw functions work in a 0..1000 world centred on the origin: scale it to
  // fill the canvas and translate (0, 0) to the middle, so positive coordinates
  // run toward the bottom-right corner.
  ctx.setTransform(w / 1000, 0, 0, h / 1000, w / 2, h / 2);

  if (gridEnabled) {
    drawGridOverlay();
  }

  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  const visible = [];
  for (const p of drawing.paths) {
    // Each path is revealed by a parameter u ∈ [0, 1] that advances at a steady
    // rate. A path is complete once u reaches 1.
    const u = penU(p);
    // `u` clamps to 0 both before a path starts and at the very instant it
    // does, so it can't tell "not yet" from "just begun". Gate on the start
    // time instead, so a just-begun path is shown at rest at u = 0
    // rather than staying hidden until the clock advances.
    if (clock >= p.start) {
      visible.push({ p, u });
    }
  }

  const angleStep = (Math.PI * 2) / symmetryFolds;
  for (let k = 0; k < symmetryFolds; k++) {
    ctx.save();
    if (k > 0) ctx.rotate(k * angleStep);
    drawVisiblePaths(visible);
    if (symmetryMirror) {
      ctx.scale(-1, 1);
      drawVisiblePaths(visible);
    }
    ctx.restore();
  }

  if (gridEnabled) {
    drawPointerMarkers();
  }
}

function drawVisiblePaths(visible) {
  for (const { p, u } of visible) {
    drawUpToU(p, u);
  }
}

function drawGridOverlay() {
  ctx.save();
  ctx.lineCap = "butt";

  // Subtle 100-unit Cartesian grid
  ctx.strokeStyle = "rgba(138, 138, 202, 0.14)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let v = -400; v <= 400; v += 100) {
    if (v === 0) continue;
    ctx.moveTo(v, -500);
    ctx.lineTo(v, 500);
    ctx.moveTo(-500, v);
    ctx.lineTo(500, v);
  }
  ctx.stroke();

  // Radial symmetry guide lines when kaleidoscope is active
  if (symmetryFolds > 1 || symmetryMirror) {
    const spokes = symmetryMirror ? symmetryFolds * 2 : symmetryFolds;
    ctx.strokeStyle = "rgba(212, 197, 160, 0.16)";
    ctx.setLineDash([6, 8]);
    ctx.beginPath();
    for (let k = 0; k < spokes; k++) {
      const a = (k * Math.PI * 2) / spokes - Math.PI / 2;
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a) * 500, Math.sin(a) * 500);
    }
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // Primary X and Y axes
  ctx.strokeStyle = "rgba(137, 221, 255, 0.34)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-500, 0);
  ctx.lineTo(500, 0);
  ctx.moveTo(0, -500);
  ctx.lineTo(0, 500);
  ctx.stroke();

  // Axis tick labels
  ctx.fillStyle = "rgba(184, 168, 136, 0.65)";
  ctx.font = "18px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  for (const v of [-400, -200, 200, 400]) {
    ctx.fillText(String(v), v, 8);
  }
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  for (const v of [-400, -200, 200, 400]) {
    ctx.fillText(String(v), 8, v);
  }
  ctx.fillText("(0, 0)", 8, 18);

  ctx.restore();
}

function drawPointerMarkers() {
  ctx.save();
  if (hoverWorld) {
    ctx.strokeStyle = "rgba(232, 216, 176, 0.28)";
    ctx.lineWidth = 1;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(hoverWorld.x, -500);
    ctx.lineTo(hoverWorld.x, 500);
    ctx.moveTo(-500, hoverWorld.y);
    ctx.lineTo(500, hoverWorld.y);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = "#e8d8b0";
    ctx.beginPath();
    ctx.arc(hoverWorld.x, hoverWorld.y, 5, 0, Math.PI * 2);
    ctx.fill();
  }
  if (pinnedWorld) {
    ctx.strokeStyle = "#89ddff";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(pinnedWorld.x, pinnedWorld.y, 9, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

// How much of a path is revealed now: its parameter u ∈ [0, 1], advancing
// linearly from its start time to its end time — 0 before it starts, 1 once
// done. A path with no positive duration (end ≤ start) appears complete the
// moment it starts.
function penU(p) {
  const duration = p.end - p.start;
  if (duration <= 0) return clock >= p.start ? 1 : 0;
  const u = (clock - p.start) / duration;
  return u < 0 ? 0 : u > 1 ? 1 : u;
}

function clamp(x, lo, hi) {
  return x < lo ? lo : x > hi ? hi : x;
}

// Stroke the first `u` fraction of a path's polyline, interpolating the final
// partial segment so the curve reveals smoothly rather than a vertex at a time.
function drawUpToU(p, u) {
  const pts = p.pts;
  const count = pts.length / 2;
  if (count < 2) return;
  const segs = count - 1;
  const f = u * segs;
  const k = Math.min(segs, Math.floor(f));
  ctx.beginPath();
  ctx.moveTo(pts[0], pts[1]);
  for (let i = 1; i <= k; i++) ctx.lineTo(pts[2 * i], pts[2 * i + 1]);
  const frac = f - k;
  if (k < segs && frac > 0) {
    const ax = pts[2 * k];
    const ay = pts[2 * k + 1];
    const bx = pts[2 * k + 2];
    const by = pts[2 * k + 3];
    ctx.lineTo(ax + (bx - ax) * frac, ay + (by - ay) * frac);
  }
  if (glowEnabled) {
    ctx.save();
    ctx.lineWidth = p.thickness;
    ctx.strokeStyle = p.color;
    ctx.shadowColor = p.color;
    ctx.shadowBlur = Math.max(10, p.thickness * 4);
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = Math.max(1, p.thickness * 0.4);
    ctx.strokeStyle = "#ffffff";
    ctx.stroke();
    ctx.restore();
  } else {
    ctx.lineWidth = p.thickness;
    ctx.strokeStyle = p.color;
    ctx.stroke();
  }
}
