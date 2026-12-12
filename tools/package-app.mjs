import { execFileSync } from "node:child_process";
import { packager } from "@electron/packager";
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dir = fileURLToPath(new URL("../", import.meta.url));
const metadata = JSON.parse(readFileSync(path.join(dir, "package.json"), "utf8"));
const version = metadata.devDependencies.electron;
const { platform, arch } = process;
const requested = process.argv.find(value => value.startsWith("--platform="))?.split("=")[1];
if (requested && requested !== platform) throw new Error("Build on the target OS, or run npm run package for this host.");
if (!["win32", "darwin", "linux"].includes(platform) || !["x64", "arm64"].includes(arch)) {
  throw new Error("Unsupported desktop platform " + platform + "-" + arch);
}
const zipName = `electron-v${version}-${platform}-${arch}.zip`;
const cacheRoot = platform === "win32" && process.env.LOCALAPPDATA && path.join(process.env.LOCALAPPDATA, "electron", "Cache");
const cacheFolder = cacheRoot && existsSync(cacheRoot)
  ? readdirSync(cacheRoot, { withFileTypes: true }).find(entry =>
      entry.isDirectory() && existsSync(path.join(cacheRoot, entry.name, zipName)))
  : null;
const electronZipDir = cacheFolder ? path.join(cacheRoot, cacheFolder.name) : undefined;
const plugin = process.argv.includes("--plugin");
if (plugin) {
  const suits = ["classic", "miles", "gwen"];
  if (suits.some(id => !existsSync(path.join(dir, "models", "spider-man", id + ".glb")))) {
    throw new Error("The separate coding plugin needs its suits. Run npm run model -- classic miles gwen first.");
  }
}
const destination = plugin
  ? process.env.SPIDER_COMPANION_DIST || path.join(dir, "dist", "Spider-Companion-Plugin")
  : process.env.COMPANIONS_DIST || path.join(dir, "dist", "Companions");
const rendererName = plugin ? "SpiderOverlayHost" : metadata.productName;
function macIcon() {
  const iconset = path.join(dir, "build", "Companions.iconset");
  const icns = path.join(dir, "build", "Companions.icns");
  mkdirSync(iconset, { recursive: true });
  for (const size of [16, 32, 128, 256, 512]) {
    for (const scale of [1, 2]) {
      const pixels = String(size * scale);
      const file = `icon_${size}x${size}${scale === 2 ? "@2x" : ""}.png`;
      execFileSync("sips", ["-z", pixels, pixels, path.join(dir, "app/branding/astronaut.png"),
        "--out", path.join(iconset, file)]);
    }
  }
  execFileSync("iconutil", ["-c", "icns", iconset, "-o", icns]);
  return icns;
}

const [runtime] = await packager({
  dir,
  name: rendererName,
  executableName: rendererName,
  icon: platform === "darwin" ? macIcon()
    : platform === "win32" ? path.join(dir, "app", "branding", "icon.ico") : undefined,
  platform, arch,
  appBundleId: "io.github.companions-coder." + (plugin ? "spider-overlay" : "desktop-companions"),
  appCategoryType: "public.app-category.entertainment",
  appCopyright: "Copyright © 2026 Desktop Companions contributors. All rights reserved.",
  extendInfo: { LSUIElement: true },
  out: destination,
  electronVersion: version,
  electronZipDir,
  overwrite: true,
  asar: false,
  // Only application folders belong in a bundle. The website archive,
  // build logs and local references must stay out even in a non-clean checkout.
  ignore: [
    /^\/(?!(?:app|build|models|node_modules|tools|hooks)(?:\/|$)|(?:package\.json|LICENSE|NOTICE\.md)$)/,
    /^\/build\/(?!overlay\.js$)/,
    plugin ? /^\/tools\/(?!attach\.mjs$)/ : /^\/(?:tools|hooks)(?:\/|$)/,
    plugin ? /^\/models\/(?!spider-man(?:\/|$))/
      : /^\/models\/(?!(?:bal-ganesh|spider-man|eve)$|bal-ganesh\/bal-ganesh\.glb$|(?:spider-man|eve)\/manifest\.json$)/,
    /^\/models\/README\.md$/, /\/authoring(?:\/|$)/, /\/(?:actions\.mp4|preview\.png)$/,
    /\/(?:\.env(?:\..*)?|[^/]+\.(?:log|tmp|zip))$/,
  ],
});
const macApp = path.join(runtime, rendererName + ".app");
const resources = platform === "darwin" ? path.join(macApp, "Contents", "Resources") : path.join(runtime, "resources");
const appDir = path.join(resources, "app");
if (plugin) {
  const appPackage = path.join(appDir, "package.json");
  writeFileSync(appPackage, JSON.stringify({ ...metadata, name: "spider-companion", main: "app/main.mjs" }, null, 2) + "\n");
  const pathToRuntime = "./" + path.relative(destination, appDir).split(path.sep).join("/") + "/";
  for (const name of ["opencode", "omp"]) {
    writeFileSync(path.join(destination, name + ".mjs"),
      `export { default } from ${JSON.stringify(pathToRuntime + "hooks/" + name + ".mjs")};\n`);
  }
  writeFileSync(path.join(destination, "attach.mjs"), `import ${JSON.stringify(pathToRuntime + "tools/attach.mjs")};\n`);
  writeFileSync(path.join(destination, "package.json"), JSON.stringify({
    name: "spider-companion", version: metadata.version, private: true, license: metadata.license, type: "module",
    exports: { ".": "./opencode.mjs" },
    omp: { extensions: ["./omp.mjs"] },
  }, null, 2) + "\n");
}
copyFileSync(path.join(dir, "docs", plugin ? "Plugin.md" : "Desktop.md"), path.join(destination, "README.md"));
for (const name of ["LICENSE", "NOTICE.md"]) {
  copyFileSync(path.join(dir, name), path.join(destination, name));
}
const licenses = path.join(destination, "licenses");
mkdirSync(licenses, { recursive: true });
for (const name of ["electron", "three", "koffi"]) {
  const source = name === "koffi" ? "LICENSE.txt" : "LICENSE";
  copyFileSync(path.join(dir, "node_modules", name, source), path.join(licenses, name + ".txt"));
}
writeFileSync(path.join(licenses, "GSAP.txt"), [
  "GSAP " + JSON.parse(readFileSync(path.join(dir, "node_modules/gsap/package.json"))).version,
  "Copyright 2008–2026 GreenSock. All rights reserved.",
  "GSAP Standard License", "https://gsap.com/standard-license/", "",
].join("\n"));
if (platform === "darwin") {
  // Users commonly move only the .app into Applications. Keep notices inside it, too.
  mkdirSync(path.join(resources, "licenses"), { recursive: true });
  for (const file of readdirSync(licenses)) copyFileSync(path.join(licenses, file), path.join(resources, "licenses", file));
  execFileSync("codesign", ["--force", "--deep", "--sign", "-", macApp]);
  execFileSync("codesign", ["--verify", "--deep", "--strict", macApp]);
}
console.log(destination);
