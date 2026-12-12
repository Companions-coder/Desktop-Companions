import test from "node:test";
import assert from "node:assert/strict";
import { prepareDesktop, prepareOverlay, bindTray } from "../app/platform.mjs";
import { foregroundDisplay } from "../app/desktop.mjs";
import { taskbarArea, desktopLimits } from "../app/companion-motion.mjs";
import { seatOnWindow } from "../app/spider-desktop.mjs";

test("the overlay uses X11 only on Linux, including on an XWayland desktop", () => {
  const switches = [];
  const app = { commandLine: { appendSwitch: (...args) => switches.push(args) } };
  for (const platform of ["darwin", "win32"]) prepareDesktop(app, platform);
  assert.deepEqual(switches, []);
  prepareDesktop(app, "linux");
  assert.deepEqual(switches, [["ozone-platform", "x11"]]);
});

test("a fresh overlay starts click-through on each OS and follows Mac spaces", () => {
  for (const platform of ["darwin", "linux", "win32"]) {
    const window = {
      setIgnoreMouseEvents(value) { this.passThrough = value; },
      setAlwaysOnTop(value) { this.onTop = value; },
      setVisibleOnAllWorkspaces(value, options) { this.spaces = value; this.fullscreen = options?.visibleOnFullScreen; },
    };
    prepareOverlay(window, platform);
    assert.equal(window.passThrough, true);
    assert.equal(window.onTop, true);
    assert.equal(Boolean(window.spaces), platform !== "win32");
    assert.equal(Boolean(window.fullscreen), platform === "darwin");
  }
});

test("a Linux tray without click events can still restore a hidden companion", () => {
  let shown = false, menu;
  bindTray({ setContextMenu(value) { menu = value; } }, { buildFromTemplate: entries => entries },
    () => assert.fail("no tray click required"), [{ click: () => { shown = true; } }], "linux");
  menu[0].click();
  assert.equal(shown, true);
});

test("window seating uses point coordinates without Win32 conversion or overlapping a side dock", () => {
  const left = {
    id: 1, bounds: { x: -1440, y: 0, width: 1440, height: 900 },
    workArea: { x: -1360, y: 32, width: 1360, height: 868 },
  };
  const right = { id: 2, bounds: { x: 0, y: 0, width: 1440, height: 900 } };
  const screen = { getAllDisplays: () => [left, right], getDisplayNearestPoint: () => right };
  const box = { x: -900, y: 290, width: 1050, height: 410 };
  const { display, foreground } = foregroundDisplay(screen, box, { x: 25, y: 30 });
  assert.equal(display, left);
  assert.deepEqual(foreground, { ...box, width: 900 });
  const size = { width: 172, height: 172 };
  const limits = desktopLimits(taskbarArea(display, []), size);
  assert.equal(limits.minX, -1360);
  assert.equal(limits.minY, 32);
  const seat = seatOnWindow(limits, foreground, size);
  assert.equal(seat.y + seat.edge, box.y);
  assert.equal(seatOnWindow(limits, { ...foreground, y: 150 }, size), null);
});
