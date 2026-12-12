import { createHash, randomUUID } from "node:crypto";
import { existsSync, readFileSync, statSync } from "node:fs";
import { mkdir, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import downloads from "./downloads.json" with { type: "json" };

// Only catalogued, already published assets can be requested. Neither the
// renderer nor a saved preference can supply a path or an arbitrary URL.
const base = "https://github.com/Companions-coder/Desktop-Companions/releases/download/";
const catalog = new Map(Object.entries(downloads.models));

export function downloadSize(id) {
  return catalog.get(id)?.bytes;
}

function matches(bytes, entry) {
  return bytes.length === entry.bytes && bytes.toString("ascii", 0, 4) === "glTF" &&
    createHash("sha256").update(bytes).digest("hex") === entry.sha256;
}

export function installedModel(id, cache, { legacy = false } = {}) {
  const entry = catalog.get(id);
  if (!entry) return;
  // Only reuse a local preview if its bytes match the published model.
  const file = legacy ? path.join(cache, "previews", id, id + ".glb") : path.join(cache, entry.file);
  try {
    if (statSync(file).size === entry.bytes && matches(readFileSync(file), entry)) return file;
  } catch (error) {
    if (error.code !== "ENOENT") console.warn("Cannot read cached companion:", error.message);
  }
}

export async function installModel(id, cache, { request = fetch, signal, progress, preserve = false } = {}) {
  const entry = catalog.get(id);
  if (!entry) throw new Error("This character has no published download.");
  const local = installedModel(id, cache);
  if (local) return local;
  const file = path.join(cache, entry.file);
  if (preserve && existsSync(file)) throw new Error("A different local model already exists at " + file);
  const timeout = AbortSignal.timeout(10 * 60_000);
  const stop = signal ? AbortSignal.any([timeout, signal]) : timeout;
  const response = await request(base + downloads.release + "/" + id + ".glb",
    { signal: stop, credentials: "omit", redirect: "follow" });
  if (!response.ok || !response.body) throw new Error("Download failed (HTTP " + response.status + ").");
  // Keep memory bounded even if a server returns an incorrect Content-Length.
  const bytes = Buffer.alloc(entry.bytes);
  let offset = 0;
  for await (const block of response.body) {
    stop.throwIfAborted();
    if (offset + block.length > bytes.length) throw new Error("Invalid model size.");
    bytes.set(block, offset);
    offset += block.length;
    progress?.(Math.floor(100 * offset / bytes.length));
  }
  if (offset !== entry.bytes || !matches(bytes, entry)) throw new Error("Model integrity check failed.");
  const temporary = file + "." + randomUUID() + ".part";
  await mkdir(path.dirname(file), { recursive: true });
  try {
    await writeFile(temporary, bytes, { signal: stop, flag: "wx" });
    stop.throwIfAborted();
    await rename(temporary, file);
  } finally {
    await rm(temporary, { force: true });
  }
  return file;
}
