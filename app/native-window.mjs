// Return only window geometry. No titles, screenshots, or application names.
export function macForeground(koffi) {
  const cg = koffi.load("/System/Library/Frameworks/CoreGraphics.framework/CoreGraphics");
  const cf = koffi.load("/System/Library/Frameworks/CoreFoundation.framework/CoreFoundation");
  const windows = cg.func("void *CGWindowListCopyWindowInfo(uint32_t options, uint32_t relativeTo)");
  const count = cf.func("long CFArrayGetCount(void *list)");
  const item = cf.func("void *CFArrayGetValueAtIndex(void *list, long index)");
  const value = cf.func("void *CFDictionaryGetValue(void *dict, void *key)");
  const number = cf.func("bool CFNumberGetValue(void *num, long type, _Out_ int32_t *out)");
  const release = cf.func("void CFRelease(void *obj)");
  const rect = koffi.struct({ x: "double", y: "double", width: "double", height: "double" });
  const bounds = cg.func("CGRectMakeWithDictionaryRepresentation", "bool",
    ["void *", koffi.out(koffi.pointer(rect))]);
  const key = name => koffi.decode(cg.symbol(name), "void *");
  const layer = key("kCGWindowLayer"), id = key("kCGWindowNumber"), frame = key("kCGWindowBounds");
  const integer = (row, property) => {
    const field = value(row, property);
    const out = [0];
    return field && number(field, 3, out) ? out[0] : undefined; // kCFNumberSInt32Type
  };
  function read(target) {
    // On-screen only, excluding desktop elements. Quartz and Electron use points.
    const list = windows(1 | 16, 0);
    if (!list) return null;
    try {
      const length = count(list);
      for (let i = 0; i < length; i++) {
        const row = item(list, i);
        if (integer(row, layer) !== 0) continue;
        const windowId = integer(row, id);
        if (!windowId || (target && windowId !== target)) continue;
        const dictionary = value(row, frame);
        const box = {};
        if (dictionary && bounds(dictionary, box) && box.width >= 170 && box.height >= 120) {
          return { windowId, box };
        }
      }
      return null;
    } finally {
      release(list);
    }
  }
  const observe = () => read()?.box ?? null;
  observe.capture = () => {
    const target = read()?.windowId;
    return () => target ? read(target)?.box ?? null : null;
  };
  return observe;
}

export function x11Foreground(koffi, screen) {
  // A separate XCB connection keeps destroyed-window errors out of Chromium's event loop.
  const xcb = koffi.load("libxcb.so.1");
  const connect = xcb.func("void *xcb_connect(const char *display, int *screen)");
  const failed = xcb.func("int xcb_connection_has_error(void *connection)");
  const disconnect = xcb.func("void xcb_disconnect(void *connection)");
  const free = koffi.load("libc.so.6").func("void free(void *ptr)");
  const cookie = koffi.struct({ sequence: "uint32_t" });
  function query(name, fields, hasWindow = true) {
    const args = hasWindow ? ["void *", "uint32_t"] : ["void *"];
    const request = xcb.func("xcb_" + name, cookie, args);
    const reply = xcb.func("xcb_" + name + "_reply", "void *", ["void *", cookie, "void *"]);
    // Decode only the fields we use, after the shared eight-byte response header.
    const type = koffi.struct({ header: koffi.array("uint8_t", 8), ...fields });
    return (...values) => {
      if (!connection || failed(connection)) return null;
      const ptr = reply(connection, request(connection, ...values), null);
      if (!ptr) return null;
      try { return koffi.decode(ptr, type); } finally { free(ptr); }
    };
  }
  const focus = query("get_input_focus", { focus: "uint32_t" }, false);
  const tree = query("query_tree", { root: "uint32_t", parent: "uint32_t" });
  const geometry = query("get_geometry", {
    root: "uint32_t", x: "int16_t", y: "int16_t", width: "uint16_t", height: "uint16_t",
  });
  const attributes = query("get_window_attributes", { visualAndBacking: koffi.array("uint8_t", 18), mapState: "uint8_t" });
  let connection = connect(null, null);
  const activeFrame = () => {
    let id = focus()?.focus;
    // Walk from the focused child up to the window manager's decorated frame.
    for (let depth = 0; id > 1 && depth < 32; depth++) {
      const parent = tree(id);
      if (!parent?.parent || id === parent.root) break;
      if (parent.parent === parent.root) return id;
      id = parent.parent;
    }
    return null;
  };
  function read(id) {
    if (!id || attributes(id)?.mapState !== 2) return null; // XCB_MAP_STATE_VIEWABLE
    const box = geometry(id);
    if (!box) return null;
    const { x, y } = screen.screenToDipPoint({ x: box.x, y: box.y });
    const end = screen.screenToDipPoint({ x: box.x + box.width, y: box.y + box.height });
    return { x, y, width: end.x - x, height: end.y - y };
  }
  const observe = () => read(activeFrame());
  observe.capture = () => {
    const target = activeFrame();
    return () => read(target);
  };
  observe.close = () => {
    if (connection) disconnect(connection);
    connection = null;
  };
  return observe;
}
