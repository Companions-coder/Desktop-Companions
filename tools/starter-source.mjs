// Build a self-contained source snapshot without changing any real refs,
// force-pushing, or copying optional assets from a developer's working tree.
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const out = path.join(root, "dist", "Desktop-Companions-Starter");
const git = (...args) => execFileSync("git", args, { cwd: root, encoding: "utf8" }).trim();
const tree = git("write-tree");
const names = git("ls-tree", "-r", "--name-only", tree).split("\n");
const starter = "models/bal-ganesh/bal-ganesh.glb";
const extras = names.filter(name => name !== starter &&
  (/\.(glb|gltf|blend|mp4|zip|bundle)$/i.test(name) || /\/authoring\/|^tools\/build_friends\.py$/.test(name)));
if (!names.includes(starter) || !names.includes("app/downloads.json") || extras.length) {
  throw new Error("Check the staged starter files. Unexpected assets: " + extras.join(", "));
}

mkdirSync(path.dirname(out), { recursive: true });
const temp = mkdtempSync(path.join(tmpdir(), "companions-starter-"));
try {
  // Write one parentless snapshot in a temporary repository. Only that
  // snapshot is reachable when Git enumerates objects for the bundle.
  const lines = execFileSync("git", ["ls-tree", "-r", "-z", tree], { cwd: root });
  const original = git("rev-parse", "--path-format=absolute", "--git-path", "objects");
  const run = (args, input) => execFileSync("git", args, {
    cwd: temp, input, encoding: "utf8",
    env: { ...process.env, GIT_ALTERNATE_OBJECT_DIRECTORIES: original },
  }).trim();
  run(["init", "--quiet", "-b", "main"]);
  run(["update-index", "-z", "--index-info"], lines);
  const snapshot = run(["write-tree"]);
  if (snapshot !== tree) throw new Error("Starter tree mismatch.");
  const commit = run(["-c", "user.name=Desktop Companions", "-c", "user.email=starter@localhost",
    "commit-tree", snapshot, "-m", "Desktop Companions starter with Bal Ganesh"]);
  run(["update-ref", "refs/heads/main", commit]);
  run(["bundle", "create", out + ".bundle", "HEAD", "refs/heads/main"]);
  run(["archive", "--format=zip", "--prefix=Desktop-Companions/", "--output=" + out + ".zip", commit]);
  console.log(out + ".bundle", out + ".zip");
} finally {
  rmSync(temp, { recursive: true, force: true });
}
