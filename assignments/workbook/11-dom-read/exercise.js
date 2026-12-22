export function pageHeading() {
  return document.querySelector("h1").textContent.trim();
}

export function productCount() {
  return document.querySelectorAll(".card").length;
}

export function productNames() {
  return Array.from(document.querySelectorAll(".card h3"), h3 => h3.textContent.trim());
}

export function priceOf(name) {
  const cards = Array.from(document.querySelectorAll(".card"));
  const card = cards.find(card => card.querySelector("h3").textContent.trim() === name);
  return card ? card.querySelector(".price").textContent.trim() : null;
}

export function soldOutNames() {
  const headings = document.querySelectorAll(".card.sold-out h3");
  return Array.from(headings, heading => heading.textContent.trim());
}

const output = document.querySelector("#output");
if (output) {
  output.textContent = `${productCount()} products. Sold out: ${soldOutNames().join(", ")}.`;
  console.log(pageHeading(), productNames(), priceOf("Pen"), soldOutNames());
}
