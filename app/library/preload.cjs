const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("library", {
  listen(init, update) {
    ipcRenderer.on("library:ready", (_, items, state) => init(items, state));
    ipcRenderer.on("library:state", (_, state) => update(state));
  },
  use: id => ipcRenderer.send("library:action", "use", id),
  download: id => ipcRenderer.send("library:action", "download", id),
  downloadAll: () => ipcRenderer.send("library:action", "all"),
  cancel: () => ipcRenderer.send("library:action", "cancel"),
});
