import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import path from "node:path";

const { platform, arch } = process;
const input = path.resolve(process.env.COMPANIONS_DIST || "dist/Companions");
const names = { win32: "Windows", darwin: "macOS", linux: "Linux" };
if (!existsSync(path.join(input, "Companions-" + platform + "-" + arch))) {
  throw new Error("Run npm run package on the target platform first.");
}
const folder = path.resolve("dist", "release");
mkdirSync(folder, { recursive: true });
const suffix = platform === "linux" ? ".tar.gz" : ".zip";
const archive = path.join(folder, "Desktop-Companions-" + names[platform] + "-" + arch + suffix);
if (platform === "darwin") {
  // Store the framework symlinks and code signatures intact.
  execFileSync("ditto", ["-c", "-k", "--sequesterRsrc", "--keepParent", input, archive]);
} else if (platform === "linux") {
  execFileSync("tar", ["-czf", archive, "-C", path.dirname(input), path.basename(input)]);
} else {
  execFileSync("tar.exe", ["-a", "-cf", archive, "-C", input, "."]);
}
console.log(archive);
