import { existsSync } from "node:fs";
import { test } from "node:test";
import downloads from "../app/downloads.json" with { type: "json" };

export function hasModel(id) {
  return existsSync(new URL("../" + downloads.models[id].file, import.meta.url));
}

export function withModels(...ids) {
  const missing = ids.filter(id => !hasModel(id));
  return missing.length
    ? (name, run) => test(name, { skip: "Optional assets. Run npm run model -- " + missing.join(" ") }, run)
    : test;
}
