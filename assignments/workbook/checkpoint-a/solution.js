import { findAllOrders, findOrderById } from "./orders-db.js";

export async function loadOrders() {
  return findAllOrders();
}

export function myOrders(orders) {
  return orders.filter(order => order.city === "Giza" && order.status === "pending");
}

export function summarize(orders) {
  return orders.reduce((total, order) => total + order.quantity, 0);
}

export async function describeOrder(id) {
  try {
    const { student, quantity, item } = await findOrderById(id);
    return `${student} ordered ${quantity} x ${item}`;
  } catch {
    return `Order ${id} not found`;
  }
}

export function toJsonLines(orders) {
  const lines = orders.map(({ item, quantity }) => ({ item, quantity }));
  return JSON.stringify(lines);
}
