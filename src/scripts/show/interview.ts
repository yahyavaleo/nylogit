import type { Vars } from "../ticker";

const accent = "var(--brand)";

const earlier = [
  { ai: true, q: 1, text: "Walk me through how you would design a rate limiter for a multi-tenant API." },
  { ai: false, text: "A token bucket per tenant, kept in Redis, so every API node reads the same count." },
];

const script = [
  { ai: true, q: 2, text: "What happens when one tenant suddenly sends ten times their usual traffic?", chip: "System design", score: "4.5" },
  { ai: false, text: "Their bucket empties and they get 429s with a retry time. Nobody else notices." },
  { ai: true, q: 3, text: "Tell me about a production incident you owned from start to finish.", chip: "Scalability", score: "4.0" },
  { ai: false, text: "Checkout webhooks timed out at peak. I traced it to a lock on the orders table and shipped the fix that night." },
  { ai: true, q: 4, text: "How would you split a monolith that three teams deploy every day?", chip: "Ownership", score: "5.0" },
  { ai: false, text: "I would start where the teams already collide, the release pipeline, and pull out one service at a time." },
];

type Line = { ai: boolean; q?: number; text: string; chip?: string; score?: string; start: number; show: number };

let at = 0;
const lines: Line[] = earlier
  .map((m, i) => ({ ...m, start: -40 + i * 20, show: -30 + i * 20 }))
  .concat(
    script.map((m) => {
      const start = at;
      at += m.ai ? 12 : 18;
      const show = at;
      at += 4;
      return { ...m, start, show };
    }),
  );

const base = 724;
const clock = (secs: number) => `${String(Math.floor(secs / 60)).padStart(2, "0")}:${String(Math.max(secs, 0) % 60).padStart(2, "0")}`;

export const messages = lines.map((m) => ({
  ai: m.ai,
  name: m.ai ? "Lora" : "Sam Carter",
  time: clock(base + Math.floor(m.show / 10)),
  text: m.text,
  chip: m.chip ?? "",
  score: m.score ? `${m.score} / 5` : "",
}));

export const rest = 80;

export const next = (t: number) => (t >= 105 ? 0 : t + 1);

export const view = (t: number) => {
  const visible = lines.filter((m) => m.show <= t).length;
  const upcoming = lines.find((m) => m.show > t && m.start <= t);
  const human = upcoming ? !upcoming.ai : false;
  const speaking = upcoming ? upcoming.ai : false;
  const asked = lines.filter((m) => m.ai && m.start <= t);
  const current = asked[asked.length - 1];
  const typed = (text: string, n: number, span: number) => text.slice(0, Math.min(text.length, Math.ceil((text.length * n) / span)));
  const wave = (k: number) => Math.sin(t * 0.9 + k);
  const pulse = (k: number) => (0.35 + 0.65 * Math.abs(Math.sin(t * 0.5 + k))).toFixed(2);
  const vars: Vars = {
    d0: pulse(0),
    d1: pulse(0.8),
    d2: pulse(1.6),
    "live-dot": accent,
    "orb-scale": speaking ? (1 + 0.02 * wave(0)).toFixed(3) : "1",
    glow: speaking ? "color-mix(in srgb, var(--brand) 25%, transparent)" : "transparent",
    spin: speaking ? "running" : "paused",
    "arc-opacity": speaking ? "1" : "0.35",
    "tile-border": human ? accent : "#353535",
    "tile-bar": human ? accent : "#4a4a4a",
    b0: human ? Math.round(6 + 5 * Math.abs(wave(0.3))) : 3,
    b1: human ? Math.round(6 + 6 * Math.abs(wave(1.7))) : 3,
    b2: human ? Math.round(6 + 5 * Math.abs(wave(2.9))) : 3,
  };
  const texts = {
    clock: clock(base + Math.floor(t / 10)),
    question: `Question ${current.q} of 12`,
    caption: speaking ? typed(current.text, t - current.start, 10) : current.text,
    count: `${visible} messages`,
    typing: human ? "Sam is answering" : "Lora is asking",
  };
  const flags = { listening: human, caption: !human, typing: !!upcoming };
  return { vars, texts, flags, visible };
};
