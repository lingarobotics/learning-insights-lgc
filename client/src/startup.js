const LOGO_SRC = "/learn-with-linga-logo-circular.png";
const RESOURCE_CAP_MS = 8000;
const MIN_PRESENT_MS = 2000;
const MESSAGE_SWAP_MS = 1200;
const CREEP_CEILING = 94;
const CREEP_TIME_CONSTANT_MS = 1000;
const COMPLETE_MS = 600;
const COMPLETE_HOLD_MS = 250;
const EXIT_MS = 900;
const MESSAGES = ["Loading Insights...", "Curating Engineering Contents"];

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

let markAppMounted;
const appMounted = new Promise((resolve) => {
  markAppMounted = resolve;
});

let started = false;

function documentLoaded() {
  if (document.readyState === "complete") return Promise.resolve();

  return new Promise((resolve) => {
    window.addEventListener("load", resolve, { once: true });
  });
}

function resourcesReady() {
  const logo = new Image();
  logo.src = LOGO_SRC;

  const resources = Promise.all([
    document.fonts?.ready ?? Promise.resolve(),
    documentLoaded(),
    logo.decode().catch(() => undefined),
  ]);

  let timer;
  const cap = new Promise((resolve) => {
    timer = setTimeout(resolve, RESOURCE_CAP_MS);
  });

  return Promise.race([resources, cap]).finally(() => clearTimeout(timer));
}

function swapMessage(element, text) {
  if (reduceMotion.matches) {
    element.textContent = text;
    return;
  }

  const out = element.animate(
    [
      { opacity: 1, transform: "translateY(0)" },
      { opacity: 0, transform: "translateY(-8px)" },
    ],
    { duration: 240, easing: "ease-in", fill: "forwards" }
  );

  out.finished.then(() => {
    out.cancel();
    element.textContent = text;
    element.animate(
      [
        { opacity: 0, transform: "translateY(10px)" },
        { opacity: 1, transform: "translateY(0)" },
      ],
      { duration: 460, easing: "cubic-bezier(0.2, 0.7, 0.2, 1)" }
    );
  });
}

function dismissSplash(splash) {
  document.documentElement.classList.remove("lwl-loading");
  document.getElementById("root").inert = false;
  splash.classList.add("is-leaving");
  window.setTimeout(() => splash.remove(), EXIT_MS + 100);
}

export function reportAppMounted() {
  document.documentElement.dataset.lwlReady = "true";
  markAppMounted();
}

// Progress is presentational: it creeps toward a ceiling below 100 and only completes after the app mounts and resources settle.
export function startSplash() {
  const splash = document.getElementById("lwl-splash");
  if (!splash || started) return;
  started = true;

  const origin = performance.now();
  const track = splash.querySelector("[data-splash-track]");
  const fill = splash.querySelector("[data-splash-fill]");
  const percent = splash.querySelector("[data-splash-percent]");
  const message = splash.querySelector("[data-splash-message]");

  let display = 0;
  let shownPercent = -1;
  let phase = "creep";
  let completeFrom = 0;
  let completeStart = null;

  const render = () => {
    const rounded = Math.round(display);
    if (rounded !== shownPercent) {
      shownPercent = rounded;
      percent.textContent = `${rounded}%`;
      track.setAttribute("aria-valuenow", String(rounded));
    }
    fill.style.transform = `scaleX(${display / 100})`;
  };

  const tick = (now) => {
    if (phase === "creep") {
      display = CREEP_CEILING * (1 - Math.exp(-Math.max(0, now - origin) / CREEP_TIME_CONSTANT_MS));
    } else if (phase === "complete") {
      completeStart ??= now;
      const progress = Math.min(1, (now - completeStart) / COMPLETE_MS);
      display = completeFrom + (100 - completeFrom) * (1 - (1 - progress) ** 3);
      if (progress === 1) {
        phase = "done";
        window.setTimeout(() => dismissSplash(splash), COMPLETE_HOLD_MS);
      }
    }

    render();
    if (phase !== "done") requestAnimationFrame(tick);
  };

  const minimumPresented = new Promise((resolve) => {
    window.setTimeout(resolve, Math.max(0, MIN_PRESENT_MS - (performance.now() - origin)));
  });

  Promise.all([appMounted, resourcesReady(), minimumPresented]).then(() => {
    completeFrom = display;
    phase = "complete";
  });

  window.setTimeout(() => swapMessage(message, MESSAGES[1]), MESSAGE_SWAP_MS);
  requestAnimationFrame(tick);
}
