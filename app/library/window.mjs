import { BrowserWindow, ipcMain, screen } from "electron";
import { fileURLToPath } from "node:url";

export function createLibraryWindow({ icon, items, state, use, downloads }) {
  let window;
  function publish() {
    if (window && !window.webContents.isLoadingMainFrame()) {
      window.webContents.send("library:state", state());
    }
  }

  ipcMain.on("library:action", (event, action, id) => {
    if (!window || event.sender !== window.webContents || event.senderFrame !== window.webContents.mainFrame) return;
    switch (action) {
      case "use": use(id); break;
      case "download": void downloads.download(id); break;
      case "all": void downloads.downloadAll(); break;
      case "cancel": downloads.cancel(); break;
    }
  });

  function open() {
    if (window) {
      if (window.isMinimized()) window.restore();
      window.show();
      window.focus();
      return;
    }
    const { workArea } = screen.getDisplayNearestPoint(screen.getCursorScreenPoint());
    const width = Math.min(items.length === 12 ? 1100 : 940, workArea.width - 24);
    const height = Math.min(items.length > 12 ? 868 : 660, workArea.height - 36);
    window = new BrowserWindow({
      icon, width, height, minWidth: 375, minHeight: 350,
      x: workArea.x + Math.round((workArea.width - width) / 2),
      y: workArea.y + Math.round((workArea.height - height) / 2),
      title: "Companion library", show: false, backgroundColor: "#f7f8fc",
      webPreferences: {
        preload: fileURLToPath(new URL("./preload.cjs", import.meta.url)),
        sandbox: true, contextIsolation: true, nodeIntegration: false,
      },
    });
    if (process.platform !== "darwin") window.removeMenu();
    window.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
    window.webContents.on("will-navigate", event => event.preventDefault());
    window.webContents.on("did-finish-load", () => {
      window.webContents.send("library:ready", items, state());
    });
    window.once("ready-to-show", () => {
      window.show();
      // On Windows a hidden startup flag can suppress the first ShowWindow.
      if (!window.isVisible() && !window.isMinimized()) {
        window.showInactive();
        window.focus();
      }
    });
    window.on("closed", () => { window = undefined; });
    void window.loadFile(fileURLToPath(new URL("./index.html", import.meta.url)));
  }

  return { open, publish };
}
