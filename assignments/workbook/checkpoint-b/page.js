import { items } from "./items.js";

export function renderItems(list) {
  const container = document.querySelector("#list");
  container.replaceChildren();
  for (const item of list) {
    const row = document.createElement("li");
    row.classList.add("goods-item");
    row.textContent = item.name;
    container.append(row);
  }
}

export function matching() {
  return items.filter(item => item.category === "stationery");
}

function showItems(filtered) {
  const visible = filtered ? matching() : items;
  renderItems(visible);
  const title = filtered ? "Stationery" : "All products";
  document.querySelector("#count").textContent = `${title} (${visible.length})`;
  document.querySelector("#narrow").hidden = filtered;
  document.querySelector("#reset").hidden = !filtered;
}

export function start() {
  showItems(false);
  document.querySelector("#narrow").onclick = () => showItems(true);
  document.querySelector("#reset").onclick = () => showItems(false);
}

// Module scripts run before DOMContentLoaded on this page.
document.addEventListener("DOMContentLoaded", start, { once: true });
