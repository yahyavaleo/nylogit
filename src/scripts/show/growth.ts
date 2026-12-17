const terms = [
  ["freight forwarder uae", "1,240", "$2,180", "46", "$47"],
  ["sea freight quote", "860", "$1,520", "38", "$40"],
  ["freight forwarder jobs", "920", "$1,410", "0", "—"],
  ["what is freight forwarding", "680", "$870", "0", "—"],
  ["customs clearance dubai", "710", "$1,190", "29", "$41"],
  ["air cargo rates", "540", "$980", "17", "$58"],
  ["freight rates to rotterdam", "430", "$760", "15", "$51"],
  ["container shipping cost", "390", "$650", "11", "$59"],
  ["lcl shipping uae", "310", "$520", "9", "$58"],
];

export const rows = terms.map(([term, clicks, cost, leads, cpl], i) => {
  const out = i === 2 || i === 3;
  return {
    term,
    clicks,
    cost,
    leads,
    cpl,
    bg: "transparent",
    color: out ? "#5c5c5c" : "#f2f2f2",
    deco: out ? "line-through" : "none",
    status: out ? "Excluded" : "Active",
    statusColor: out ? "#5c5c5c" : "#b9b9b9",
    dot: out ? "transparent" : "#4ade80",
    dotBorder: out ? "#5c5c5c" : "#4ade80",
  };
});

const W = 440;
const H = 190;
const end = 0.97;
const y = (v: number) => H - (v / 3) * H;
const ease = (a: number, b: number, x: number) => {
  const k = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return k * k * (3 - 2 * k);
};
const noise = (x: number) => 0.035 * Math.sin(x * 61) + 0.025 * Math.sin(x * 137 + 1.3) + 0.015 * Math.sin(x * 251 + 0.4);
const waste = (x: number) => 0.78 + noise(x) * 0.8 - 0.6 * ease(0.3, 0.42, x) + 0.04 * Math.sin(x * 40) * ease(0.42, 0.5, x);
const total = (x: number) =>
  0.98 + noise(x + 0.5) - 0.06 * ease(0.2, 0.28, x) + 1.5 * ease(0.32, 0.43, x) - 0.2 * ease(0.47, 0.53, x) + 0.17 * ease(0.56, 0.64, x);
const xs = Array.from({ length: 65 }, (_, i) => (end * i) / 64);
const pt = (x: number, v: number) => `${(x * W).toFixed(1)} ${y(v).toFixed(1)}`;
const top = xs.map((x) => pt(x, total(x)));
const mid = xs.map((x) => pt(x, waste(x)));
const nowX = (end * W).toFixed(1);
const nowY = y(total(end)).toFixed(1);

export const graph = {
  handleOpacity: "1",
  abOpacity: "1",
  abShift: 0,
  liftOpacity: "1",
  liftScale: "1",
  resOpacity: "1",
  resShift: 0,
  convArea: `M${top.join("L")}L${[...mid].reverse().join("L")}Z`,
  wasteArea: `M${mid.join("L")}L${nowX} ${H}L0 ${H}Z`,
  convLine: `M${top.join("L")}`,
  wasteLine: `M${mid.join("L")}`,
  nowX,
  nowY,
  nowLine: `M${nowX} ${nowY}V${H}`,
  convLabelX: 222,
  convLabelOpacity: "1",
  roas: "4.6x",
};

const stops = [50, 78, 50, 22];

export const rest = 150;

export const next = (t: number) => (t >= 175 ? 0 : t + 1);

export const split = (t: number) => {
  const seg = Math.floor(t / 22);
  const into = Math.min(1, (t % 22) / 16);
  const from = stops[seg % 4];
  const to = stops[(seg + 1) % 4];
  return (from + (to - from) * into * into * (3 - 2 * into)).toFixed(1);
};
