import { findProduct, findAllProducts } from "./fake-db.js";

export async function productName(id) {
  const product = await findProduct(id);
  return product.name;
}

export async function priceLabel(id) {
  const { name, price } = await findProduct(id);
  return `${name} costs ${price} EGP`;
}

export async function safeProductName(id) {
  try {
    return await productName(id);
  } catch {
    return "Not found";
  }
}

export async function namesInStock() {
  const products = await findAllProducts();
  return products.filter(product => product.inStock).map(product => product.name);
}
