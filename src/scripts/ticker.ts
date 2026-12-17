import { still } from "./media";

export type Vars = Record<string, string | number>;

export const paint = (root: HTMLElement, vars: Vars) => {
  for (const [key, value] of Object.entries(vars)) root.style.setProperty(`--${key}`, String(value));
};

export const ticker = (root: HTMLElement, ms: number, next: (tick: number) => number, apply: (tick: number) => void, rest: number) => {
  if (still.matches) {
    apply(rest);
    return;
  }
  let tick = 0;
  let timer: number | undefined;
  apply(tick);
  const start = () => {
    timer ??= window.setInterval(() => {
      tick = next(tick);
      apply(tick);
    }, ms);
  };
  const stop = () => {
    clearInterval(timer);
    timer = undefined;
  };
  new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop())).observe(root);
};
