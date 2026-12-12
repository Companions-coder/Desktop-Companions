import { downloadSize } from "../model-library.mjs";
import catalog from "../downloads.json" with { type: "json" };

// One queue for both the tray and the library. Closing the window doesn't
// cancel a transfer, and a batch never changes the active companion.
export function createDownloads({ installed, install, register, changed }) {
  let batch;
  const failed = new Set();

  function state() {
    return {
      failed: [...failed],
      pending: batch && {
        ids: [...batch.ids], total: batch.total, percent: batch.percent,
        stopping: batch.controller.signal.aborted,
      },
    };
  }

  async function drain() {
    const { ids, controller } = batch;
    const { signal } = controller;
    while (ids.length && !signal.aborted) {
      const id = ids[0];
      const progress = percent => {
        if (signal.aborted || percent === batch.percent) return;
        batch.percent = percent;
        changed();
      };
      try {
        const file = await install(id, { signal, progress });
        register(id, file);
      } catch (error) {
        if (!signal.aborted) {
          failed.add(id);
          console.warn("Could not install", id, error.message);
        }
      }
      ids.shift();
      batch.percent = 0;
      if (ids.length && !signal.aborted) changed();
    }
    batch = undefined;
    changed();
  }

  function enqueue(ids) {
    if (batch?.controller.signal.aborted) return;
    const queued = new Set(batch?.ids);
    const additions = [...new Set(ids)].filter(id => downloadSize(id) && !installed.has(id) && !queued.has(id));
    if (!additions.length) return;
    const start = !batch;
    batch ??= { controller: new AbortController(), ids: [], total: 0, percent: 0 };
    for (const id of additions) failed.delete(id);
    batch.ids.push(...additions);
    batch.total += additions.length;
    changed();
    if (start) return drain();
  }

  return {
    state,
    download: id => enqueue([id]),
    downloadAll: () => enqueue(Object.keys(catalog.models)),
    cancel() {
      if (!batch) return;
      batch.controller.abort();
      changed();
    },
  };
}
