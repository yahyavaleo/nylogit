import type { Vars } from "../ticker";

export const catalog = [
  { name: "Doritos Cool Ranch 9.25 oz", sku: "SKU-00010", stock: 576, price: 3, thumb: "ranch" },
  { name: "Doritos Nacho Cheese 9.25 oz", sku: "SKU-00011", stock: 828, price: 3, thumb: "nacho" },
  { name: "Cheetos Puffs 8 oz", sku: "SKU-00012", stock: 324, price: 2.75, thumb: "puffs" },
  { name: "Cheetos Crunchy 8.5 oz", sku: "SKU-00013", stock: 672, price: 2.75, thumb: "crunchy" },
  { name: "Lay's Classic 8 oz", sku: "SKU-00014", stock: 522, price: 2.9, thumb: "lays" },
];

const rounds = [
  { start: 10, word: "dorit", pick: 1, args: "24 with 5% off", ctn: 24, rate: 3, off: 0.05 },
  { start: 100, word: "cheet", pick: 3, args: "12", ctn: 12, rate: 2.75, off: 0 },
];

export const money = (v: number) => v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const items = rounds.map((r) => {
  const p = catalog[r.pick];
  return {
    name: p.name,
    thumb: p.thumb,
    qty: `${r.ctn}${r.ctn === 1 ? " pc" : " pcs"} @ USD ${money(r.rate)}${r.off ? `, less USD ${money(r.rate * r.off)}/pc` : ""}`,
    line: money(r.ctn * r.rate * (1 - r.off)),
  };
});

export const results = catalog.map((p) => ({
  name: p.name,
  meta: `${p.sku} · ${p.stock.toLocaleString("en-US")} in stock`,
  price: money(p.price),
  thumb: p.thumb,
}));

const grammar = (a: string) => (!a ? "quantity" : !a.includes(" with") ? " with discount" : "");

export const rest = 200;

export const next = (t: number) => (t >= 260 ? 0 : t + 1);

export const view = (t: number) => {
  let product = "";
  let typed = "";
  let ghost = "product";
  let open = false;
  let query = "";
  let pick = -1;
  const added: typeof rounds = [];
  for (const r of rounds) {
    const typeEnd = r.start + r.word.length * 2;
    const chosen = typeEnd + 8;
    const argsEnd = chosen + 2 + Math.ceil(r.args.length * 1.1);
    const enter = argsEnd + 8;
    if (t >= enter) {
      added.push(r);
      continue;
    }
    if (t < r.start) break;
    if (t < chosen) {
      query = r.word.slice(0, Math.min(r.word.length, Math.floor((t - r.start) / 2)));
      typed = query;
      ghost = " quantity";
      open = true;
      if (t >= typeEnd + 2) pick = r.pick;
    } else {
      product = `${catalog[r.pick].name} `;
      const n = Math.max(0, Math.min(r.args.length, Math.floor((t - chosen - 2) / 1.1)));
      typed = r.args.slice(0, n);
      ghost = grammar(typed);
    }
    break;
  }
  const shown = catalog
    .map((p, i) => ({ ...p, i }))
    .filter((p) => !query || p.name.toLowerCase().includes(query))
    .slice(0, 4)
    .map((p) => p.i);
  let list = 0;
  let disc = 0;
  for (const r of added) {
    const gross = r.ctn * r.rate;
    list += gross;
    disc += gross * r.off;
  }
  const net = list - disc;
  const gst = net * 0.08875;
  const vars: Vars = { "drop-opacity": open ? "1" : "0", "drop-shift": open ? 0 : 6 };
  const texts = {
    count: String(added.length),
    product,
    typed,
    ghost,
    list: money(list),
    disc: disc ? `−${money(disc)}` : "0.00",
    gst: money(gst),
    total: money(net + gst),
  };
  return { vars, texts, empty: added.length === 0, count: added.length, shown, pick };
};
