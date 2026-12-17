const accent = "var(--brand)";
const glow = "color-mix(in srgb, var(--brand) 18%, transparent)";
const groups = [[0], [1, 2], [3], [4], [5]];

export const rest = 6;

export const next = (tick: number) => (tick >= 9 ? 0 : tick + 1);

export const view = (tick: number) => {
  const step = Math.min(tick, 6);
  const vars: Record<string, string | number> = {};
  groups.forEach((set, i) => {
    const on = set.includes(step);
    vars[`c${i}-border`] = on ? accent : "#2e2e2e";
    vars[`c${i}-shadow`] = on ? `0 0 0 3px ${glow}` : "none";
    vars[`c${i}-spin`] = on ? 1 : 0;
    vars[`c${i}-ok`] = step > set[set.length - 1] ? 1 : 0;
  });
  [1, 3, 4, 5].forEach((n, i) => {
    vars[`e${i}`] = step > n ? "#6a6a6a" : "#333333";
    vars[`f${i}`] = step === n ? 1 : 0;
  });
  vars.k0 = step === 1 ? accent : "#2e2e2e";
  vars.k1 = step === 2 ? accent : "#2e2e2e";
  return vars;
};
