import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import catalog from "../app/downloads.json" with { type: "json" };
import { createDownloads } from "../app/library/downloads.mjs";

const published = Object.keys(catalog.models);

function setup(transfer = async () => {}) {
  const installed = new Set(["bal-ganesh"]);
  const requests = [];
  const updates = [];
  const queue = createDownloads({
    installed,
    async install(id, options) {
      requests.push(id);
      await transfer(id, options);
      return id + ".glb";
    },
    register(id, path) {
      assert.equal(path, id + ".glb");
      installed.add(id);
    },
    changed: () => updates.push(queue.state()),
  });
  return { queue, installed, requests, updates };
}

test("browsing needs only lightweight local portraits and never starts a transfer", () => {
  const { queue, requests } = setup();
  for (const id of ["bal-ganesh", ...published]) {
    const file = readFileSync(new URL("../app/library/portraits/" + id + ".webp", import.meta.url));
    assert.equal(file.toString("ascii", 8, 12), "WEBP");
  }
  for (const id of ["bal-ganesh", "noir", "2099", "../x", undefined]) queue.download(id);
  assert.deepEqual(requests, []);
  assert.equal(queue.state().pending, undefined);
});

test("individual picks queue once in order and report the current file's progress", async () => {
  const { queue, requests, installed, updates } = setup(async (id, { progress }) => progress(42));
  const done = queue.download("eve");
  queue.download("gwen");
  queue.download("eve");
  assert.deepEqual(queue.state().pending.ids, ["eve", "gwen"]);
  await done;
  assert.deepEqual(requests, ["eve", "gwen"]);
  assert.deepEqual([...installed], ["bal-ganesh", "eve", "gwen"]);
  assert.ok(updates.some(s => s.pending?.ids[0] === "gwen" && s.pending.percent === 42));
  assert.equal(queue.state().pending, undefined);
});

test("download all skips installed and already queued companions", async () => {
  const { queue, installed, requests } = setup();
  installed.add("snowman");
  installed.add("eve");
  const done = queue.download("miles");
  queue.downloadAll();
  queue.downloadAll();
  await done;
  await queue.downloadAll();
  assert.deepEqual(requests.sort(), published.filter(id => id !== "eve" && id !== "snowman").sort());
  assert.deepEqual(queue.state().failed, []);
});

test("if one transfer fails, the others finish and download all retries only missing files", async () => {
  let offline = true;
  const { queue, installed, requests } = setup(async id => {
    if (id === "bb-8" && offline) throw new Error("Offline");
  });
  await queue.downloadAll();
  assert.deepEqual(queue.state().failed, ["bb-8"]);
  assert.ok(!installed.has("bb-8"));
  assert.deepEqual(requests, published);
  offline = false;
  await queue.downloadAll();
  assert.deepEqual(requests, [...published, "bb-8"]);
  assert.deepEqual(queue.state().failed, []);
});

test("cancel stops the current file and its queue, preserving completed downloads", async () => {
  const { queue, requests, installed } = setup(async (id, { signal }) => {
    if (id === published[1]) {
      queue.cancel();
      signal.throwIfAborted();
    }
  });
  await queue.downloadAll();
  assert.deepEqual(requests, published.slice(0, 2));
  assert.deepEqual([...installed], ["bal-ganesh", published[0]]);
  assert.deepEqual(queue.state(), { pending: undefined, failed: [] });
});
