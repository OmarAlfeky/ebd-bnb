const products = [];

export function readForm() {
  return {
    name: document.querySelector("#name").value.trim(),
    price: Number(document.querySelector("#price").value),
  };
}

export function clearForm() {
  document.querySelector("#name").value = "";
  document.querySelector("#price").value = "";
}

export function renderList(items) {
  const list = document.querySelector("#list");
  list.replaceChildren();
  for (const item of items) {
    const card = document.createElement("li");
    card.classList.add("card");
    const heading = document.createElement("h3");
    heading.textContent = item.name;
    const label = document.createElement("p");
    label.classList.add("price");
    label.textContent = `${item.price} EGP`;
    card.append(heading, label);
    list.append(card);
  }
}

function handleSubmit(event) {
  event.preventDefault();
  const item = readForm();
  const error = document.querySelector("#error");
  if (!item.name) {
    error.textContent = "Give the product a name.";
    return;
  }
  if (!Number.isFinite(item.price) || item.price <= 0) {
    error.textContent = "Give the product a price.";
    return;
  }
  error.textContent = "";
  products.push(item);
  renderList(products);
  clearForm();
}

export function wireForm() {
  const form = document.querySelector("#product-form");
  form.querySelector("#price").step = "any";
  form.addEventListener("submit", handleSubmit);
}

wireForm();
