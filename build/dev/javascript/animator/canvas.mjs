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
// { paths: [{ pts: Float64Array [x0,y0,...], thickness, color, start, end }] }
let drawing = null;
let rate = 1; // a multiple of normal speed; negative plays the drawing backward
let clock = 0; // the drawing's time, in tenths of a second, in [0, endClock]
let lastTs = 0;
let running = false;
let framesWithoutCanvas = 0;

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
  if (!running) {
    running = true;
    lastTs = performance.now();
    requestAnimationFrame(frame);
  }
}

///MAY NEED TO REMOVE. 
let background = "space"; // "space" = blue sky + stars, "plain" = no backdrop

export function setBackground(style) {
  background = style;
}

// ── Star Catch mini game!! ──
let goldStars = [];
let score = 0;

function spawnGoldStars() {
  goldStars = [];
  for (let i = 0; i < 8; i++) {
    goldStars.push({
      x: Math.random() * 700 - 350,
      y: Math.random() * 700 - 350,
      phase: Math.random() * 6,
    });
  }
}
spawnGoldStars();

// Called from Gleam by the "New stars" button.
export function newStars() {
  spawnGoldStars();
  score = 0;
}

function drawGoldStars() {
  const t = performance.now() / 1000;
  for (const s of goldStars) {
    const r = 16 + Math.sin(t * 4 + s.phase) * 3; // pulses
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const ang = -Math.PI / 2 + (i * Math.PI) / 5;
      const rad = i % 2 === 0 ? r : r * 0.45;
      const px = s.x + Math.cos(ang) * rad;
      const py = s.y + Math.sin(ang) * rad;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = "#ffd93d";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#ffffff";
    ctx.stroke();
  }
}

// Collect any star within reach of the cat, with a pop of sparkles.
function collectStars(x, y) {
  for (let i = goldStars.length - 1; i >= 0; i--) {
    const s = goldStars[i];
    if (Math.hypot(s.x - x, s.y - y) < 40) {
      goldStars.splice(i, 1);
      score += 1;
      for (let j = 0; j < 12; j++) {
        sparkles.push({
          x: s.x + (Math.random() - 0.5) * 60,
          y: s.y + (Math.random() - 0.5) * 60,
          born: performance.now(),
          size: 3 + Math.random() * 3,
          color: SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)],
        });
      }
    }
  }
  // Cleared the board? Bring out a fresh batch and keep the score.
  if (goldStars.length === 0) spawnGoldStars();
}

// The score is drawn in screen pixels (not the 0..1000 world) so it stays
// in the corner at a readable size.
function drawScore() {
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const size = Math.max(16, Math.round(canvas.width / 28));
  ctx.font = "bold " + size + "px 'Trebuchet MS', sans-serif";
  ctx.textBaseline = "top";
  ctx.lineWidth = 4;
  ctx.strokeStyle = "#000000";
  ctx.fillStyle = "#ffd93d";
  const label = "⭐ Score: " + score;
  ctx.strokeText(label, size, size);
  ctx.fillText(label, size, size);
  ctx.restore();
}

// Sparkles that fade out behind the cat.
const sparkles = [];
const SPARKLE_LIFE = 700; // milliseconds
const SPARKLE_COLORS = ["#ffffff", "#ffff99", "#ff99ff", "#99ffff"];
let lastRenderClock = 0; // lets us spawn sparkles only while time is moving

function spawnSparkles(x, y) {
  sparkles.push({
    x: x - facing * (30 + Math.random() * 40), // behind the cat
    y: y + (Math.random() - 0.5) * 50,
    born: performance.now(),
    size: 2 + Math.random() * 2,
    color: SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)],
  });
  if (sparkles.length > 150) sparkles.shift();
}

function drawSparkles() {
  const now = performance.now();
  for (let i = sparkles.length - 1; i >= 0; i--) {
    const s = sparkles[i];
    const age = (now - s.born) / SPARKLE_LIFE;
    if (age >= 1) {
      sparkles.splice(i, 1);
      continue;
    }
    ctx.globalAlpha = 1 - age;
    ctx.fillStyle = s.color;
    const u = s.size;
    const arm = age < 0.5 ? 2 * u : u; // the plus shrinks as it fades
    ctx.fillRect(s.x, s.y, u, u);
    ctx.fillRect(s.x - arm, s.y, arm, u);
    ctx.fillRect(s.x + u, s.y, arm, u);
    ctx.fillRect(s.x, s.y - arm, u, arm);
    ctx.fillRect(s.x, s.y + u, u, arm);
  }
  ctx.globalAlpha = 1;
}

// A fixed field of stars in the 0..1000 world, generated once with a seeded
// random so they don't jump around every time the page reloads.
const STARS = [];
{
  let seed = 12345;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  for (let i = 0; i < 70; i++) {
    STARS.push({ x: rand() * 1000 - 500, y: rand() * 1000 - 500, phase: rand() * 4 });
  }
}

// Each star cycles dot -> small plus -> big plus -> small plus, like Nyan Cat's.
// It uses real time rather than `clock`, so stars keep twinkling when paused.
function drawStars() {
  const t = performance.now() / 1000;
  const u = 4; // star pixel size in world units
  ctx.fillStyle = "#ffffff";
  for (const s of STARS) {
    const stage = Math.floor(t * 3 + s.phase) % 4;
    ctx.fillRect(s.x, s.y, u, u);
    if (stage === 0) continue;
    const n = stage === 2 ? 2 : 1; // arm length in pixels
    ctx.fillRect(s.x - n * u, s.y, n * u, u);
    ctx.fillRect(s.x + u, s.y, n * u, u);
    ctx.fillRect(s.x, s.y - n * u, u, n * u);
    ctx.fillRect(s.x, s.y + u, u, n * u);
  }
}

/// our trailstyle for Nyan cat!
let trailStyle = "classic"; // "classic" = six stripes, "rainbow" = shifting hue

const STRIPES = ["#ff0000", "#ff9900", "#ffff00", "#33ff00", "#0099ff", "#6633ff"];

export function setTrailStyle(style) {
  trailStyle = style;
}

let facing = 1; // 1 = Nyan Cat (faces right), -1 = Tac Nyan (mirrored)

// The cat sprite: one character per pixel, '.' is transparent.
const CAT = [
  ".kkkkkkkkkkk.k..k.",
  "kppppppppppkkgkkgk",
  "kpmmmmmmmmpkgggggk",
  "kpmmsmmmmmpkgkgkgk",
  "kpmmmmmsmmpkgggggk",
  "kpmsmmmmmmpkgxgxgk",
  "kpmmmmmmsmpkgwwwgk",
  "kpmmsmmmmmpkkgggkk",
  "kppppppppppk.kkkk.",
  ".kkkkkkkkkkk......",
  ".kgk.kgk...kgk.kgk",
];
const CAT_COLORS = {
  k: "#000000", // outline and eyes
  p: "#f9d49b", // pastry
  m: "#ff99ff", // frosting
  s: "#ff3399", // sprinkles
  g: "#999999", // fur
  x: "#ff9999", // cheeks
  w: "#ffffff", // mouth
}
  // Tac Nyan: the same sprite grid with an evil waffle palette.
const TAC_COLORS = {
  k: "#000000", // outline and eyes
  p: "#b07a3a", // waffle
  m: "#6b3b1f", // chocolate frosting
  s: "#3a1d0e", // dark sprinkles
  g: "#555555", // dark fur
  x: "#aa3333", // angry cheeks
  w: "#dddddd", // mouth
};
const CAT_PX = 5; // world units per sprite pixel 
// MAY NEED TO REMOVE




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
}

function frame(ts) {
  // Cap dt so a backgrounded/paused tab can't jump the clock far ahead.
  const dt = Math.min((ts - lastTs) / 1000, 0.1);
  lastTs = ts;
  //may remove!!!
    if (rate > 0) facing = 1;
    else if (rate < 0) facing = -1; // at rate 0 it keeps its last facing
  //may remove!!!

  // The clock runs forward, each path drawing in over its window and then
  // staying; there is no loop back to an empty canvas. It is bounded at both
  // ends: reverse rewinds only as far as the start (0), and forward stops the
  // instant the last path has fully drawn (endClock), so time never runs on past
  // a finished drawing.
  clock += dt * rate * TENTHS_PER_SECOND;
  clock = clamp(clock, 0, drawing.endClock);
  render();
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
  return true;
}

/*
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
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  for (const p of drawing.paths) {
    // Each path is revealed by a parameter u ∈ [0, 1] that advances at a steady
    // rate. A path is complete once u reaches 1.
    const u = penU(p);
    // `u` clamps to 0 both before a path starts and at the very instant it
    // does, so it can't tell "not yet" from "just begun". Gate on the start
    // time instead, so a just-begun path is shown at rest at u = 0
    // rather than staying hidden until the clock advances.
    if (clock >= p.start) {
      drawUpToU(p, u);
    }
  }
} */

  // MIGHT REMOVE
function render() {
  if (!findCanvas()) return;
  ensureSize();
  const w = canvas.width;
  const h = canvas.height;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, w, h);
  if (background === "space") {
    ctx.fillStyle = "#003366";
    ctx.fillRect(0, 0, w, h);
  }
  ctx.setTransform(w / 1000, 0, 0, h / 1000, w / 2, h / 2);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  if (background === "space") drawStars();

  drawGoldStars(); // game stars sit under the trails

  let lead = null;
  let leadStart = -Infinity;
  for (const p of drawing.paths) {
    const u = penU(p);
    if (clock >= p.start) {
      const tip = drawUpToU(p, u);
      if (tip && p.start >= leadStart) {
        leadStart = p.start;
        lead = tip;
      }
    }
  }

  const moving = clock !== lastRenderClock;
  lastRenderClock = clock;
  if (lead && moving) spawnSparkles(lead.x, lead.y);
  drawSparkles();

  if (lead) collectStars(lead.x, lead.y);
  if (lead) drawCat(lead.x, lead.y, lead.angle);
  drawScore();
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

//MIGHT REMOVE 
// Draw the cat centred on (x, y). The mirror flip makes Tac Nyan.
function drawCat(x, y, angle) {
  const bob = Math.sin(clock * 1.5) * 4;
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.rotate(angle);                // ← new: tilt along the line
  ctx.scale(facing, 1);
  const ox = -(CAT[0].length * CAT_PX) / 2;
  const oy = -(CAT.length * CAT_PX) / 2;
  for (let r = 0; r < CAT.length; r++) {
    for (let c = 0; c < CAT[r].length; c++) {
      const ch = CAT[r][c];
      if (ch === ".") continue;
      ctx.fillStyle = (facing === 1 ? CAT_COLORS : TAC_COLORS)[ch];
      ctx.fillRect(ox + c * CAT_PX, oy + r * CAT_PX, CAT_PX + 0.4, CAT_PX + 0.4);
    }
  }
  ctx.restore();
}



// Stroke the first `u` fraction of a path's polyline, interpolating the final
// partial segment so the curve reveals smoothly rather than a vertex at a time.
//function drawUpToU(p, u) {
//  const pts = p.pts;
//  const count = pts.length / 2;
//  if (count < 2) return;
//  const segs = count - 1;
//  const f = u * segs;
//  const k = Math.min(segs, Math.floor(f));
//  ctx.beginPath();
//  ctx.moveTo(pts[0], pts[1]);
//  for (let i = 1; i <= k; i++) ctx.lineTo(pts[2 * i], pts[2 * i + 1]);
//  const frac = f - k;
//  if (k < segs && frac > 0) {
//    const ax = pts[2 * k];
//    const ay = pts[2 * k + 1];
//    const bx = pts[2 * k + 2];
//    const by = pts[2 * k + 3];
//    ctx.lineTo(ax + (bx - ax) * frac, ay + (by - ay) * frac);
//  }
//  ctx.lineWidth = p.thickness;
//  ctx.strokeStyle = p.color;
//  ctx.stroke();
//}
function drawUpToU(p, u) {
  const pts = p.pts;
  const count = pts.length / 2;
  if (count < 2) return null;
  const segs = count - 1;
  const f = u * segs;
  const k = Math.min(segs, Math.floor(f));
  let tipX = pts[2 * k];
  let tipY = pts[2 * k + 1];
  const path = new Path2D();
  path.moveTo(pts[0], pts[1]);
  for (let i = 1; i <= k; i++) path.lineTo(pts[2 * i], pts[2 * i + 1]);
  const frac = f - k;
  if (k < segs && frac > 0) {
    const ax = pts[2 * k];
    const ay = pts[2 * k + 1];
    const bx = pts[2 * k + 2];
    const by = pts[2 * k + 3];
    tipX = ax + (bx - ax) * frac;
    tipY = ay + (by - ay) * frac;
    path.lineTo(tipX, tipY);
  }

  if (trailStyle === "classic") {
    const dx = tipX - pts[0];
    const dy = tipY - pts[1];
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    const bandW = p.thickness;
    ctx.save();
    ctx.lineCap = "butt";
    ctx.lineWidth = bandW;
    for (let i = 0; i < STRIPES.length; i++) {
      const off = (i - (STRIPES.length - 1) / 2) * bandW;
      ctx.save();
      ctx.translate(nx * off, ny * off);
      ctx.strokeStyle = STRIPES[i];
      ctx.stroke(path);
      ctx.restore();
    }
    ctx.restore();
  } else {
    ctx.lineWidth = p.thickness;
    ctx.strokeStyle = p.color;
    ctx.stroke(path);
  }

  // Tilt: direction of the current segment, flipped to point rightward so the
  // cat never turns upside down, and clamped so it only leans a little.
  const s = Math.min(k, segs - 1);
  let dirX = pts[2 * s + 2] - pts[2 * s];
  let dirY = pts[2 * s + 3] - pts[2 * s + 1];
  if (dirX < 0) {
    dirX = -dirX;
    dirY = -dirY;
  }
  const angle = clamp(Math.atan2(dirY, dirX), -0.6, 0.6);
  return { x: tipX, y: tipY, angle };
}

// for my nyan cat... just sneaking this in here
export function getTime() {
  return clock; 
}
