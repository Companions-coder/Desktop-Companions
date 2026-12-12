// Exercise the packaged app with a fresh profile. No user preferences or caches are shared.
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, readdirSync, realpathSync, rmSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { _electron as electron } from "playwright-core";
import { setTimeout as delay } from "node:timers/promises";
import { pathToFileURL } from "node:url";

const { platform, arch } = process;
const dist = path.resolve(process.env.COMPANIONS_DIST || "dist/Companions");
const runtime = path.join(dist, "Companions-" + platform + "-" + arch);
const mac = path.join(runtime, "Companions.app/Contents");
const executablePath = platform === "darwin" ? path.join(mac, "MacOS/Companions")
  : path.join(runtime, platform === "win32" ? "Companions.exe" : "Companions");
const resources = platform === "darwin" ? path.join(mac, "Resources") : path.join(runtime, "resources");
const models = path.join(resources, "app/models");
assert.deepEqual(readdirSync(models, { recursive: true }).filter(file => file.endsWith(".glb")),
  [path.join("bal-ganesh", "bal-ganesh.glb")]);
for (const file of ["LICENSE", "NOTICE.md", "README.md", "licenses/electron.txt", "licenses/three.txt",
  "licenses/koffi.txt", "licenses/GSAP.txt"]) assert.ok(readFileSync(path.join(dist, file)).length);

const profile = mkdtempSync(path.join(os.tmpdir(), "companions-smoke-"));
let instance;
try {
  const args = ["--user-data-dir=" + profile, "--library"];
  if (process.env.CI && platform !== "darwin") args.push("--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader");
  // First launch can include Rosetta translation of the Electron framework.
  instance = await electron.launch({ executablePath, args, timeout: 180000 });
  instance.process().stderr.on("data", message => console.log(message.toString().slice(0, 500)));
  // Loading the library can race with the overlay during the initial launch.
  async function findWindow(url) {
    const deadline = Date.now() + 150000;
    while (Date.now() < deadline) {
      const page = instance.windows().find(page => page.url().endsWith(url));
      if (page) return page;
      await delay(200);
    }
    throw new Error("Missing " + url + " in " + instance.windows().map(page => page.url()).join(", "));
  }
  const overlay = await findWindow("/overlay.html");
  console.log("Overlay loaded", overlay.url());
  overlay.on("pageerror", error => console.error(error.message));
  overlay.on("console", message => { if (message.type() === "error") console.error(message.text()); });
  await overlay.locator('#view[data-model="bal-ganesh"][data-animation], #fallback:not([hidden])')
    .first().waitFor({ timeout: 150000 });
  assert.equal(await overlay.locator("#fallback").isVisible(), false);
  assert.equal(await overlay.locator("#view").evaluate(canvas => {
    const gl = canvas.getContext("webgl2");
    return Boolean(gl && !gl.isContextLost() && gl.drawingBufferWidth && gl.drawingBufferHeight);
  }), true);
  const started = await instance.evaluate(({ app, BrowserWindow, screen }) => {
    const window = BrowserWindow.getAllWindows().find(win => win.webContents.getURL().startsWith("spider:"));
    return { profile: app.getPath("userData"), visible: window.isVisible(), top: window.isAlwaysOnTop(),
      size: window.getSize(), cursor: screen.getCursorScreenPoint() };
  });
  assert.equal(realpathSync(started.profile), realpathSync(profile));
  assert.ok(started.visible && started.top && started.size.every(n => n > 0));
  assert.ok(Number.isFinite(started.cursor.x));
  console.log("Overlay ready", platform, arch, started.size);
  const library = await findWindow("/library/index.html");
  await library.locator('[data-id="bal-ganesh"] button').waitFor();
  assert.equal(await library.locator('[data-filter="installed"] span').textContent(), "1");
  // Hosted displays may have no foreground owner. Still exercise the native
  // observer, including lookup by a captured window ID and safe disconnection.
  const entry = pathToFileURL(path.join(resources, "app/app/desktop.mjs"));
  const { observeForeground } = await import(entry.href);
  const observe = observeForeground({ screenToDipPoint: point => point });
  try {
    assert.equal(typeof observe.capture, "function", "Native window observer could not initialize");
    const read = observe.capture();
    const box = read();
    if (box) assert.ok(Number.isFinite(box.x) && Number.isFinite(box.y) && box.width > 0 && box.height > 0);
    console.log("Window geometry", box ?? "no focused window");
  } finally {
    observe.close?.();
  }
  const eve = library.locator('[data-id="eve"] button');
  await eve.click();
  await eve.filter({ hasText: /Use|Retry/ }).waitFor({ timeout: 60000 });
  if ((await eve.textContent()).includes("Retry")) await eve.click();
  await eve.filter({ hasText: /^\s*Use\s*$/ }).waitFor({ timeout: 60000 });
  await eve.click();
  await overlay.locator('#view[data-model="eve"]').waitFor();
  await library.locator('[data-id="bal-ganesh"] button').click();
  await overlay.locator('#view[data-model="bal-ganesh"]').waitFor();
  console.log("Library downloaded EVE, switched and returned to Bal Ganesh");
} finally {
  try { await instance?.close(); }
  finally { rmSync(profile, { recursive: true, force: true, maxRetries: 5 }); }
}
