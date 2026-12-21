const LOGO_SRC = "/learn-with-linga-logo-circular.png";
const STARTUP_TIMEOUT_MS = 2500;
const SPLASH_EXIT_MS = 450;

function documentLoaded() {
  if (document.readyState === "complete") return Promise.resolve();

  return new Promise((resolve) => {
    window.addEventListener("load", resolve, { once: true });
  });
}

// Resolves when fonts, the document and the logo are ready, or after a cap so a stalled asset never blocks the app.
export function waitForStartup() {
  const logo = new Image();
  logo.src = LOGO_SRC;

  const ready = Promise.all([
    document.fonts?.ready ?? Promise.resolve(),
    documentLoaded(),
    logo.decode().catch(() => undefined),
  ]);

  let timer;
  const timeout = new Promise((resolve) => {
    timer = setTimeout(resolve, STARTUP_TIMEOUT_MS);
  });

  return Promise.race([ready, timeout]).finally(() => clearTimeout(timer));
}

export function dismissSplash() {
  document.documentElement.classList.remove("lwl-loading");
  document.getElementById("root").inert = false;

  const splash = document.getElementById("lwl-splash");
  if (!splash) return;

  splash.classList.add("is-leaving");
  window.setTimeout(() => splash.remove(), SPLASH_EXIT_MS);
}
