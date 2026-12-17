import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";

let server: Server;
let baseUrl = "";

before(async () => {
  server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  baseUrl = `http://127.0.0.1:${typeof addr === "object" && addr ? addr.port : 0}`;
});
after(() => server.close());

test("GET /api/health exact contract", async () => {
  const r = await fetch(`${baseUrl}/api/health`);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, agente: "ara1101", porta: 11010 });
});

test("GET /api/demo returns the fictional night guide", async () => {
  const r = await fetch(`${baseUrl}/api/demo`);
  const d = await r.json();
  assert.equal(d.estimatedSleepMin, 315);
  assert.equal(d.score, 39.5);
  assert.ok(d.tips.length > 5);
});

test("POST /api/guide guides a user routine", async () => {
  const r = await fetch(`${baseUrl}/api/guide`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ bedtime: "23:00", wakeTime: "07:00", screenMinutesLastHour: 45 }),
  });
  assert.equal(r.status, 200);
  const d = await r.json();
  assert.equal(d.timeInBedMin, 480);
  assert.ok(d.tips.some((t: { code: string }) => t.code === "screens_close"));
});

test("POST /api/guide rejects invalid JSON and invalid routines", async () => {
  const bad = await fetch(`${baseUrl}/api/guide`, { method: "POST", body: "{nope" });
  assert.equal(bad.status, 400);
  const bad2 = await fetch(`${baseUrl}/api/guide`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ bedtime: "noon", wakeTime: "07:00" }),
  });
  assert.equal(bad2.status, 400);
});

test("GET / serves the trilingual page; unknown route 404s", async () => {
  const r = await fetch(`${baseUrl}/`);
  assert.equal(r.status, 200);
  const html = await r.text();
  assert.ok(html.includes("ARA 1101"));
  assert.ok(html.includes('data-lang="en"') && html.includes('data-lang="pt"') && html.includes('data-lang="es"'));
  const nf = await fetch(`${baseUrl}/nope`);
  assert.equal(nf.status, 404);
});
