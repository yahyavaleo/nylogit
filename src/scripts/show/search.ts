const bold = "NY Logit is a software and automation company for brands going to market.".split(" ");
const tail =
  "It builds AI products and automations, runs growth marketing and SEO and GEO, and develops custom software for companies in trade, logistics, finance, recruitment and telecom.".split(
    " ",
  );

export const rest = 200;

export const next = (t: number) => (t >= 260 ? 0 : t + 1);

export const view = (t: number) => {
  const n = Math.max(0, Math.floor((t - 34) * 0.9));
  const b = Math.min(n, bold.length);
  const r = Math.max(0, Math.min(n - bold.length, tail.length));
  const done = r === tail.length;
  return {
    vars: {
      "q-opacity": t >= 6 ? "1" : "0",
      "q-shift": t >= 6 ? 0 : 8,
      "search-opacity": t >= 12 && t < 34 ? "1" : "0",
      "pill-opacity": done ? "1" : "0",
      "pill-scale": done ? "1" : "0.8",
    },
    texts: {
      bold: bold.slice(0, b).join(" "),
      tail: r ? ` ${tail.slice(0, r).join(" ")}` : "",
    },
  };
};
