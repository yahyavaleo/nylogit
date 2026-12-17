try {
  const setting = localStorage.getItem("theme") ?? "dark";
  const system = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  document.documentElement.dataset.theme = setting === "system" ? system : setting === "light" ? "light" : "dark";
} catch {}
