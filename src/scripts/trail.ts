import { hover, still } from "./media";

const cw = 24;
const ch = 12;

for (const host of document.querySelectorAll<HTMLElement>("[data-trail-host]")) {
  const layer = host.querySelector<HTMLElement>("[data-trail]");
  if (!layer) continue;
  const cells = new Map<string, HTMLElement>();
  let last: string | undefined;

  host.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse" || !hover.matches || still.matches) return;
    const box = layer.getBoundingClientRect();
    const col = Math.floor((event.clientX - box.left) / cw);
    const row = Math.floor((event.clientY - box.top) / ch);
    const key = `${col}:${row}`;
    if (key === last) return;
    last = key;
    const existing = cells.get(key);
    if (existing) {
      existing.style.animation = "none";
      void existing.offsetWidth;
      existing.style.animation = "";
      return;
    }
    const cell = document.createElement("span");
    cell.className = "trail-cell";
    cell.style.left = `${col * cw}px`;
    cell.style.top = `${row * ch}px`;
    cell.addEventListener("animationend", () => {
      cell.remove();
      cells.delete(key);
    });
    cells.set(key, cell);
    layer.append(cell);
  });

  host.addEventListener("pointerleave", () => {
    last = undefined;
  });
}
