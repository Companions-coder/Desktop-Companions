import assert from "node:assert/strict";
import { test } from "node:test";
import { mkdtempSync, readFileSync, rmSync, existsSync, readdirSync } from "node:fs";
import path from "node:path";
import { tmpdir } from "node:os";
import downloads from "../app/downloads.json" with { type: "json" };
import { installedModel, installModel, downloadSize } from "../app/model-library.mjs";
import { selectionFrom } from "../app/companion-motion.mjs";
import { characters } from "../app/characters.mjs";
import { withModels } from "./optional-models.mjs";
import spiders from "../models/spider-man/manifest.json" with { type: "json" };

function emptyCache(t) {
  const cache = mkdtempSync(path.join(tmpdir(), "companions-library-"));
  t.after(() => rmSync(cache, { recursive: true, force: true }));
  return cache;
}

test("fresh, missing and retired selections start with Bal Ganesh without requiring a suit", () => {
  const installed = new Set(["bal-ganesh"]);
  for (const saved of [undefined, { category: "eve" }, { category: "spider-man", model: "miles" }]) {
    assert.equal(selectionFrom(saved, [], installed).category, "bal-ganesh");
  }
  assert.equal(selectionFrom(undefined, spiders.models, characters).category, "bal-ganesh");
  assert.equal(selectionFrom({ category: "spider-man", model: "miles" }, [spiders.models[1]], installed).model, "miles");
  assert.ok(existsSync(new URL("../models/bal-ganesh/bal-ganesh.glb", import.meta.url)));
});

test("only published optional characters are downloadable, including individual suits", async () => {
  const expected = [...characters].filter(([id]) => id !== "bal-ganesh").map(([id]) => id);
  expected.push(...spiders.models.map(m => m.id));
  assert.deepEqual(Object.keys(downloads.models).sort(), expected.sort());
  for (const id of ["../test", "bal-ganesh", "noir", "2099", "constructor"]) {
    assert.equal(downloadSize(id), undefined);
    await assert.rejects(installModel(id, "."), /no published download/);
  }
});

test("invalid, truncated and cancelled downloads cannot become installed models", async t => {
  const cache = emptyCache(t);
  for (const bytes of [12, downloadSize("eve"), downloadSize("eve")+1]) {
    const buffer = Buffer.alloc(bytes);
    buffer.write("glTF");
    await assert.rejects(installModel("eve", cache, { request: async () => new Response(buffer) }), /size|integrity/);
  }
  const controller = new AbortController();
  controller.abort();
  await assert.rejects(installModel("eve", cache, { signal: controller.signal,
    request: async () => new Response("partial") }), { name: "AbortError" });
  assert.equal(installedModel("eve", cache), undefined);
  assert.deepEqual(readdirSync(cache), []);
});

withModels("eve")("choosing EVE fetches only her GLB and reuses the verified offline copy", async t => {
  const cache = emptyCache(t);
  const bytes = readFileSync(new URL("../models/eve/eve.glb", import.meta.url));
  const calls = [];
  const request = async url => { calls.push(url); return new Response(bytes); };
  const file = await installModel("eve", cache, { request });
  assert.equal(await installModel("eve", cache, { request }), file);
  assert.deepEqual(calls, ["https://github.com/Companions-coder/Desktop-Companions/releases/download/" +
    downloads.release + "/eve.glb"]);
  assert.deepEqual(readdirSync(path.join(cache, "models")), ["eve"]);
});
