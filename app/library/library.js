const filters = document.querySelectorAll("[data-filter]");
const list = document.querySelector("ul");
const all = document.querySelector("#all");
const transfer = document.querySelector("#transfer");
const errors = document.querySelector("#errors");
const status = document.querySelector("#status");
const cards = new Map();
const mb = bytes => (bytes / 1e6).toFixed(1) + " MB";
let filter = "all";
let current;

function label(button, text, icon) {
  const span = button.querySelector("span");
  if (span.textContent !== text) span.textContent = text;
  const svg = button.querySelector("svg");
  svg.toggleAttribute("hidden", !icon);
  if (icon) svg.querySelector("use").setAttribute("href", "#" + icon);
}

function init(items, state) {
  for (const item of items) {
    const { id, name, portrait } = item;
    const card = document.querySelector("template").content.firstElementChild.cloneNode(true);
    card.dataset.id = id;
    card.querySelector("img").src = portrait;
    const title = card.querySelector("h2");
    title.textContent = name;
    if (id === "bal-ganesh") {
      const badge = document.createElement("small");
      badge.textContent = "Default";
      title.append(badge);
    }
    const button = card.querySelector("button");
    button.onclick = () => {
      if (current.installed.includes(id)) window.library.use(id);
      else window.library.download(id);
    };
    cards.set(id, { ...item, card, button });
    list.append(card);
  }
  update(state);
}

function update(state) {
  const { pending, installed, active, failed } = state;
  const waiting = pending?.ids ?? [];
  const counts = { all: cards.size, installed: installed.length, available: cards.size - installed.length };
  let remaining = 0;
  for (const [id, { card, button, name, bytes }] of cards) {
    const local = installed.includes(id);
    const queued = waiting.includes(id);
    const error = failed.includes(id);
    card.hidden = filter === "installed" ? !local : filter === "available" && local;
    card.classList.toggle("installed", local);
    card.classList.toggle("active", id === active);
    card.classList.toggle("failed", error);
    button.disabled = id === active || queued || (pending?.stopping && !local);
    if (id === active) label(button, "Active", "check");
    else if (local) label(button, "Use", "use");
    else if (queued) label(button, waiting[0] === id ? pending.percent + "%" : "Queued");
    else {
      remaining += bytes;
      label(button, (error ? "Retry" : "Download") + " · " + mb(bytes), error ? "retry" : "arrow");
    }
    button.setAttribute("aria-label", name + ", " + button.textContent.trim());
  }

  for (const button of filters) {
    const value = button.dataset.filter;
    button.setAttribute("aria-pressed", filter === value);
    button.querySelector("span").textContent = counts[value];
  }
  document.querySelector("#empty").hidden = counts[filter] > 0;
  all.disabled = !remaining || !!pending?.stopping;
  if (remaining) label(all, "Download all · " + mb(remaining), "arrow");
  else if (pending) label(all, "Downloading…");
  else label(all, "All installed", "check");

  transfer.hidden = !pending;
  if (pending) {
    const item = pending.total - waiting.length + 1;
    const index = pending.total > 1 ? item + " of " + pending.total + " · " : "";
    transfer.querySelector("strong").textContent = pending.stopping ? "Cancelling…"
      : index + "Downloading " + cards.get(waiting[0]).name + " · " + pending.percent + "%";
    transfer.querySelector("progress").value = pending.percent;
    transfer.querySelector("button").disabled = pending.stopping;
  }
  errors.hidden = !failed.length;
  if (failed.length) {
    const names = failed.map(id => cards.get(id).name).join(", ");
    const message = "Couldn’t download " + names + ". Check your connection and free space, then retry.";
    if (errors.textContent !== message) errors.textContent = message;
  }
  if (current?.active !== active) status.textContent = cards.get(active).name + " is active.";
  else if (current?.pending && !pending) status.textContent = installed.length + " companions installed.";
  else if (waiting.length && current?.pending?.ids[0] !== waiting[0]) {
    status.textContent = "Downloading " + cards.get(waiting[0]).name;
  }
  current = state;
}

for (const button of filters) {
  button.onclick = () => {
    if (!current) return;
    filter = button.dataset.filter;
    document.querySelector("main").scrollTop = 0;
    update(current);
  };
}
all.onclick = () => window.library.downloadAll();
transfer.querySelector("button").onclick = () => window.library.cancel();
window.library.listen(init, update);
