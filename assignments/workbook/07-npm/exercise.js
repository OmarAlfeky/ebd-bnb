import dayjs from "dayjs";

export function formatDate(dateString) {
  return dayjs(dateString).format("DD/MM/YYYY");
}

export function yearOf(dateString) {
  return dayjs(dateString).year();
}

export function addDays(dateString, days) {
  return dayjs(dateString).add(days, "day").format("YYYY-MM-DD");
}

// Nano ID can generate unique identifiers for products.
export const myPackage = "nanoid";
