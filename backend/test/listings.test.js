import test from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";

const api = "http://localhost:3000/api";
const listings = api + "/listings";
const headers = { "Content-Type": "application/json" };

test("health and browser access", async () => {
  const res = await fetch(api + "/health", { headers: { Origin: "http://localhost:5173" } });
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { status: "ok" });
  assert.equal(res.headers.get("access-control-allow-origin"), "*");
});

test("reject missing price", async () => {
  const res = await fetch(listings, { method: "POST", headers, body: "{}" });
  assert.equal(res.status, 400);
});

test("create, read, update and remove only the test listing", async t => {
  const title = "Lab check " + randomUUID();
  const created = await fetch(listings, {
    method: "POST", headers, body: JSON.stringify({ title, pricePerNight: 75 }),
  });
  assert.equal(created.status, 201);
  const saved = await created.json();
  assert.equal(saved.title, title);
  assert.match(saved._id, /^[a-f0-9]{24}$/i);
  const url = listings + "/" + saved._id;
  let deleted = false;
  t.after(async () => {
    if (!deleted) await fetch(url, { method: "DELETE" });
  });
  const all = await fetch(listings);
  assert.equal(all.status, 200);
  assert.ok((await all.json()).some(item => item._id === saved._id));
  const read = await fetch(url);
  assert.equal(read.status, 200);
  assert.equal((await read.json()).pricePerNight, 75);
  const updated = await fetch(url, {
    method: "PUT", headers, body: JSON.stringify({ title, pricePerNight: 90 }),
  });
  assert.equal(updated.status, 200);
  assert.equal((await (await fetch(url)).json()).pricePerNight, 90);
  const removed = await fetch(url, { method: "DELETE" });
  assert.equal(removed.status, 204);
  deleted = true;
  assert.equal((await fetch(url)).status, 404);
});
