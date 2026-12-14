export function bindTitleEffect() {
  document.addEventListener("mousemove", (e) => {
    const title = e.target instanceof HTMLElement ? e.target.closest(".app-title") : null;
    if (!title) return;

    const rect = title.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    title.style.setProperty("--mx", `${x}%`);
  });

  document.addEventListener("mouseout", (e) => {
    const title = e.target instanceof HTMLElement ? e.target.closest(".app-title") : null;
    if (title) title.style.removeProperty("--mx");
  });
}