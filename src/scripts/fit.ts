const fit = (stage: HTMLElement) => {
  const [w, h] = (stage.dataset.fit || "1280").split(",").map(Number);
  const s = Math.min(1, stage.clientWidth / w, h ? stage.clientHeight / h : Infinity);
  stage.style.setProperty("--s", String(s));
};

const observer = new ResizeObserver((entries) => {
  for (const entry of entries) fit(entry.target as HTMLElement);
});

for (const stage of document.querySelectorAll<HTMLElement>("[data-fit]")) {
  fit(stage);
  observer.observe(stage);
}
