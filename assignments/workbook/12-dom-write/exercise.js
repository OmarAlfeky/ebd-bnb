export function addProduct(name, price) {
  const card = document.createElement("li");
  card.classList.add("card");

  const heading = document.createElement("h3");
  heading.textContent = name;
  const label = document.createElement("p");
  label.classList.add("price");
  label.textContent = `${price} EGP`;

  card.append(heading, label);
  document.querySelector("#list").append(card);
}

function findCard(name) {
  const cards = Array.from(document.querySelectorAll("#list .card"));
  return cards.find(card => card.querySelector("h3").textContent === name);
}

export function removeProduct(name) {
  const card = findCard(name);
  if (card) card.remove();
}

export function markSoldOut(name) {
  const card = findCard(name);
  if (card) card.classList.add("sold-out");
}

export function clearProducts() {
  document.querySelector("#list").replaceChildren();
}

function addNotebook() {
  addProduct("Notebook", 45);
}

export function wireButtons() {
  document.querySelector("#add").addEventListener("click", addNotebook);
  document.querySelector("#reset").addEventListener("click", clearProducts);
}

wireButtons();
