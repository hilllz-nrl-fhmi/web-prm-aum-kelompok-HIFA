import "./scroll-reveal.css";

const targets = [
  "#root > main > .hero",
  "#root > main > h1",
  "#root > main > h2",
  "#root > main > h3",
  "#root > main > p:not([role])",
  "#root > main > .payNewsSort",
  "#root > main > .paySpot",
  "#root > main > .chapter",
  "#root > main > .reading > *",
  "#root > main section:not(.chapter, .reading) > :is(h2, .row, .empty)",
  "#root > main :is(.grid, .payRoutineGrid) > article",
  "#root > main .stats > div",
  "#root > main.kontak .split > *",
  "#root > main > .empty",
  "#root > main > .row",
  "#root > aside",
  "#root > .payFooter .pfGrid > *",
  "#root > .payFooter .pfBase",
].join(", ");

const root = document.getElementById("root");
const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

function startReveal() {
  const pending = new Set();
  const seen = new WeakSet();

  function reveal(el, delay = 0) {
    pending.delete(el);
    io.unobserve(el);
    el.style.setProperty("--pay-reveal-delay", delay + "ms");
    el.classList.remove("payRevealPending");
    el.classList.add("payRevealVisible");
  }

  const io = new IntersectionObserver(entries => {
    const visible = entries
      .filter(entry => entry.isIntersecting && pending.has(entry.target))
      .map(entry => entry.target)
      .sort((a, b) => a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);

    visible.forEach((el, i) => reveal(el, Math.min(i, 4) * 80));
  }, { rootMargin: "0px 0px -16px 0px", threshold: 0 });

  function scan() {
    // Lepaskan elemen halaman lama setelah navigasi atau pergantian data.
    for (const el of pending) {
      if (!root.contains(el) || !el.matches(targets)) {
        io.unobserve(el);
        el.classList.remove("payRevealPending");
        pending.delete(el);
      }
    }
    if (motion.matches) return;

    root.querySelectorAll(targets).forEach(el => {
      if (seen.has(el)) {
        // React dapat memperbarui className ketika data berubah.
        if (pending.has(el)) el.classList.add("payRevealPending");
        return;
      }
      seen.add(el);
      // Konten yang telah dilewati atau sedang menerima fokus tetap terlihat.
      if (el.getBoundingClientRect().bottom <= 0 || el.contains(document.activeElement)) return;

      pending.add(el);
      el.classList.add("payRevealPending");
      io.observe(el);
    });
  }

  function focus(event) {
    for (const el of [...pending]) {
      if (el.contains(event.target)) reveal(el);
    }
  }

  function preference() {
    if (motion.matches) {
      for (const el of [...pending]) reveal(el);
    }
  }

  const observer = new MutationObserver(records => {
    if (records.some(record => [...record.addedNodes, ...record.removedNodes]
      .some(node => node.nodeType === Node.ELEMENT_NODE))) scan();
  });
  observer.observe(root, { childList: true, subtree: true });
  root.addEventListener("focusin", focus);
  motion.addEventListener("change", preference);
  scan();

  // Bersihkan observer ketika Vite memuat ulang modul saat pengembangan.
  if (import.meta.hot) {
    import.meta.hot.dispose(() => {
      observer.disconnect();
      io.disconnect();
      root.removeEventListener("focusin", focus);
      motion.removeEventListener("change", preference);
      pending.forEach(el => el.classList.remove("payRevealPending"));
    });
  }
}

if (root && "IntersectionObserver" in window && "MutationObserver" in window) {
  startReveal();
}
