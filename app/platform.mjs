// Electron must choose its Linux display backend before app.ready.
export function prepareDesktop(app, platform = process.platform) {
  if (platform === "linux") {
    // Native Wayland cannot report the global cursor or position an overlay.
    // On a Wayland desktop this selects the compositor's XWayland server.
    app.commandLine.appendSwitch("ozone-platform", "x11");
  }
}

export function prepareOverlay(window, platform = process.platform) {
  window.setAlwaysOnTop(true, "screen-saver");
  window.setIgnoreMouseEvents(true);
  if (platform === "darwin") {
    window.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true, skipTransformProcessType: true });
  } else if (platform === "linux") {
    window.setVisibleOnAllWorkspaces(true);
  }
}

// Linux status notifiers require an attached menu. On Windows and macOS we can
// build it on demand to reflect the current selection and download progress.
export function bindTray(tray, Menu, open, shortcuts, platform = process.platform) {
  if (platform === "linux") {
    tray.setContextMenu(Menu.buildFromTemplate(shortcuts));
    return;
  }
  tray.on("click", open);
  tray.on("right-click", open);
}
