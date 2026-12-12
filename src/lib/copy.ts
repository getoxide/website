/**
 * The inline script the Code block ships: it adds the Copy button and an
 * external `role="status"` live region after the page is parsed, so the server
 * HTML carries no dead control and no client component (Design system, Code
 * block; issue #32). Reading pages have no hydration at all, so this is the
 * only thing that makes Copy work there. It is idempotent: every code block
 * renders it, and the first run marks the blocks it has handled and registers
 * one document-level Invoker Commands listener (with a click fallback when
 * `CommandEvent` is unavailable).
 */
export const COPY_SCRIPT = `(() => {
  const timers = new WeakMap();
  let lastMsg = "";
  let idx = 0;

  function report(btn, ok) {
    const tip = btn.nextElementSibling;
    if (typeof clearTimeout === "function") clearTimeout(timers.get(btn));
    const label = ok ? "Copied" : "Copy failed";
    btn.textContent = label;
    if (tip) {
      let msg = label;
      if (msg === lastMsg) msg += "\\u00A0";
      lastMsg = msg;
      tip.textContent = msg;
    }
    timers.set(
      btn,
      setTimeout(() => {
        btn.textContent = "Copy";
        if (tip) tip.textContent = "";
      }, 2000),
    );
  }

  function copy(btn, pre) {
    let t = pre.textContent || "";
    if (t.endsWith("\\n")) t = t.slice(0, -1);
    navigator.clipboard.writeText(t).then(
      () => report(btn, true),
      () => report(btn, false),
    );
  }

  function listen() {
    if (document._oxCopy) return;
    document._oxCopy = true;
    if (typeof window !== "undefined" && "CommandEvent" in window) {
      document.addEventListener(
        "command",
        (e) => {
          if (e.command === "--copy" && e.source && e.target) {
            copy(e.source, e.target);
          }
        },
        true,
      );
    } else {
      document.addEventListener("click", (e) => {
        if (e.defaultPrevented) return;
        const btn = e.target?.closest?.('button[command="--copy"]');
        if (!btn) return;
        const target = document.getElementById(btn.getAttribute("commandfor"));
        if (target) copy(btn, target);
      });
    }
  }

  function run() {
    listen();
    for (const el of document.querySelectorAll("[data-copy]")) {
      if (el.getAttribute("data-copy-ready")) continue;
      el.setAttribute("data-copy-ready", "");
      const pre = el.querySelector("pre");
      if (!pre || !navigator.clipboard) continue;
      if (!pre.id) pre.id = "copy-pre-" + idx++;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = el.getAttribute("data-copy-class") || "";
      btn.setAttribute("command", "--copy");
      btn.setAttribute("commandfor", pre.id);
      btn.textContent = "Copy";
      const tip = document.createElement("span");
      tip.className = el.getAttribute("data-copy-status-class") || "";
      tip.setAttribute("role", "status");
      el.appendChild(btn);
      el.appendChild(tip);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }
})();`;
