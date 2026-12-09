for (const panel of document.querySelectorAll("[data-filter-panel]")) {
  const controls = panel.querySelector("[data-filter-controls]");
  const items = [...panel.querySelectorAll("[data-filter-item]")];
  const query = controls.querySelector("input[type=search]");
  const empty = panel.querySelector("[data-filter-empty]");
  const count = panel.querySelector("[data-filter-count]");
  function update() {
    const terms = (query?.value || "").trim().toLowerCase().split(/\s+/).filter(Boolean);
    const selected = [...controls.querySelectorAll("input:checked")].map(input => input.value).filter(Boolean);
    let shown = 0;
    for (const item of items) {
      const tags = JSON.parse(item.dataset.filterItem);
      const content = (item.dataset.keywords || item.textContent).toLowerCase();
      item.hidden = !(selected.every(tag => tags.includes(tag)) && terms.every(term => content.includes(term)));
      if (!item.hidden) shown++;
    }
    empty.hidden = shown !== 0;
    if (count) count.textContent = shown + (shown === 1 ? " note" : " notes");
  }
  controls.addEventListener("input", update);
  controls.hidden = false;
  update();
}
