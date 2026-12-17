import { hover, still } from "./media";

type Cell = { col: number; row: number; fill: number; top: number; left: number };
type Paint = { col: number; row: number; start: number; alpha: number };

const selector = ".cells, .cells-md, .cells-lg";
const reach = 1.5;
const falloff = 2;
const edgeAlpha = 0.45;
const fillAlpha = 0.7;
const rise = 0.035;
const fall = 0.34;
const hold = 3;
const fade = 0.8;
const dash = 2;
const stroke = 0.5;

const interactive = "a, button, input, label, select, textarea, summary, [role=tab]";

function attach(host: HTMLElement) {
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  host.prepend(canvas);
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let cw = 24;
  let ch = 12;
  let offset = 0;
  let ink = "#f2f2f2";
  let tint = "#1f1f1f";
  let pointer: { x: number; y: number } | null = null;
  let frame = 0;
  let last = 0;
  let cells = new Map<number, Cell>();
  let targets = new Map<number, Cell>();
  const paints = new Map<number, Paint>();

  const key = (col: number, row: number) => row * 100000 + col;
  const locate = (x: number, y: number) => ({ col: Math.floor((x - offset) / cw), row: Math.floor(y / ch) });

  function measure() {
    const style = getComputedStyle(host);
    width = host.clientWidth;
    height = host.clientHeight;
    cw = parseFloat(style.getPropertyValue("--cell-w")) || 24;
    ch = parseFloat(style.getPropertyValue("--cell-h")) || 12;
    offset = (width / 2) % cw;
    const ratio = devicePixelRatio || 1;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx!.setTransform(ratio, 0, 0, ratio, 0, 0);
    cells = new Map();
    colours();
    aim();
  }

  function colours() {
    const style = getComputedStyle(host);
    ink = style.getPropertyValue("--fg").trim() || ink;
    tint = style.getPropertyValue("--bg-dim").trim() || tint;
    schedule();
  }

  function raise(col: number, row: number, side: "fill" | "top" | "left", value: number) {
    if (value <= 0 || row < 0 || row * ch >= height) return;
    const k = key(col, row);
    let cell = targets.get(k);
    if (!cell) {
      cell = { col, row, fill: 0, top: 0, left: 0 };
      targets.set(k, cell);
    }
    cell[side] = Math.max(cell[side], value);
  }

  function aim() {
    targets = new Map();
    if (!pointer) return;
    const { x, y } = pointer;
    const here = locate(x, y);
    raise(here.col, here.row, "fill", 1);
    const radius = reach * Math.min(cw, ch);
    const from = locate(x - radius, y - radius);
    const to = locate(x + radius, y + radius);
    for (let row = from.row; row <= to.row + 1; row++) {
      for (let col = from.col; col <= to.col + 1; col++) {
        const x0 = offset + col * cw;
        const y0 = row * ch;
        const top = Math.hypot(x < x0 ? x0 - x : x > x0 + cw ? x - x0 - cw : 0, y - y0);
        if (top < radius) raise(col, row, "top", (1 - top / radius) ** falloff);
        const left = Math.hypot(x - x0, y < y0 ? y0 - y : y > y0 + ch ? y - y0 - ch : 0);
        if (left < radius) raise(col, row, "left", (1 - left / radius) ** falloff);
      }
    }
  }

  function ease(dt: number) {
    const up = still.matches ? 1 : 1 - Math.exp(-dt / rise);
    const down = still.matches ? 1 : 1 - Math.exp(-dt / fall);
    let moving = false;
    for (const [k, t] of targets) if (!cells.has(k)) cells.set(k, { col: t.col, row: t.row, fill: 0, top: 0, left: 0 });
    for (const [k, cell] of cells) {
      const target = targets.get(k);
      for (const side of ["fill", "top", "left"] as const) {
        const goal = target?.[side] ?? 0;
        const now = cell[side];
        if (now === goal) continue;
        let next = now + (goal - now) * (goal > now ? up : down);
        if (Math.abs(goal - next) < 0.004) next = goal;
        cell[side] = next;
        if (next !== goal) moving = true;
      }
      if (!target && !cell.fill && !cell.top && !cell.left) cells.delete(k);
    }
    return moving;
  }

  function age(time: number) {
    const tail = still.matches ? 0 : fade;
    for (const [k, paint] of paints) {
      const seconds = (time - paint.start) / 1000;
      if (seconds >= hold + tail) paints.delete(k);
      else paint.alpha = seconds > hold ? 1 - (seconds - hold) / tail : 1;
    }
    return paints.size > 0;
  }

  function block(col: number, row: number, alpha: number) {
    ctx!.globalAlpha = alpha;
    ctx!.fillRect(offset + col * cw + stroke, row * ch + stroke, cw - stroke, ch - stroke);
  }

  function draw() {
    ctx!.clearRect(0, 0, width, height);
    ctx!.fillStyle = tint;
    for (const paint of paints.values()) block(paint.col, paint.row, paint.alpha);
    for (const cell of cells.values()) if (cell.fill) block(cell.col, cell.row, cell.fill * fillAlpha);
    ctx!.fillStyle = ink;
    for (const cell of cells.values()) {
      const x0 = offset + cell.col * cw;
      const y0 = cell.row * ch;
      if (cell.top) {
        ctx!.globalAlpha = cell.top * edgeAlpha;
        for (let i = 0; i < cw; i += dash * 2) ctx!.fillRect(x0 + i, y0, dash, stroke);
      }
      if (cell.left) {
        ctx!.globalAlpha = cell.left * edgeAlpha;
        for (let i = 0; i < ch; i += dash * 2) ctx!.fillRect(x0, y0 + i, stroke, dash);
      }
    }
    ctx!.globalAlpha = 1;
  }

  function tick(time: number) {
    frame = 0;
    const dt = Math.min(0.05, (time - last) / 1000 || 0.016);
    last = time;
    const moving = ease(dt);
    const painting = age(time);
    draw();
    if (moving || painting) schedule();
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(tick);
  }

  function leave() {
    if (!pointer) return;
    pointer = null;
    aim();
    last = performance.now();
    schedule();
  }

  function move(event: PointerEvent) {
    const target = event.target as Element;
    if (!hover.matches || target.closest(selector) !== host) return leave();
    const box = canvas.getBoundingClientRect();
    pointer = { x: event.clientX - box.left, y: event.clientY - box.top };
    aim();
    if (event.buttons & 1 && !target.closest(interactive)) {
      const { col, row } = locate(pointer.x, pointer.y);
      paints.set(key(col, row), { col, row, start: performance.now(), alpha: 1 });
    }
    if (!frame) last = performance.now();
    schedule();
  }

  host.addEventListener("pointermove", move);
  host.addEventListener("pointerdown", move);
  host.addEventListener("pointerleave", leave);
  host.addEventListener("pointercancel", leave);
  new ResizeObserver(measure).observe(host);
  new MutationObserver(colours).observe(document.documentElement, { attributeFilter: ["data-theme"] });
}

for (const host of document.querySelectorAll<HTMLElement>(selector)) attach(host);
