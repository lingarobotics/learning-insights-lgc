import { useEffect, useRef } from "react";

const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

const REST_HEADING = -30;
const IDLE_MS = 320;
const MOVE_EPSILON = 0.35;

const EDITABLE_SELECTOR =
  'input:not([type="button"]):not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="submit"]):not([type="reset"]):not([type="file"]):not([type="color"]), textarea, [contenteditable]:not([contenteditable="false"])';

const INTERACTIVE_SELECTOR =
  'a[href], button, summary, select, label[for], [role="button"], [role="link"], [role="tab"], [role="menuitem"], input[type="button"], input[type="checkbox"], input[type="radio"], input[type="range"], input[type="submit"], input[type="reset"], [data-cursor="interactive"]';

const TEXT_SELECTOR =
  "p, li, h1, h2, h3, h4, h5, h6, blockquote, pre, code, td, th, dt, dd, figcaption, span, em, strong, b, i, small, cite, time";

function resolveMode(element, pressedFromNative) {
  if (pressedFromNative) return "native";
  if (element.closest(EDITABLE_SELECTOR)) return "native";
  if (element.closest(INTERACTIVE_SELECTOR)) return "custom";
  return element.closest(TEXT_SELECTOR) ? "native" : "custom";
}

const toDegrees = (radians) => (radians * 180) / Math.PI;
const normalizeAngle = (degrees) => ((((degrees + 180) % 360) + 360) % 360) - 180;

function attachCursor(root, plane, svg) {
  const html = document.documentElement;
  const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY);

  const pointer = { x: 0, y: 0 };
  const pending = { x: 0, y: 0 };
  const drift = { x: 0, y: 0 };
  let heading = REST_HEADING;
  let movementHeading = REST_HEADING;
  let bank = 0;
  let lastMoveAt = -Infinity;
  let frame = 0;
  let foldAnimation = null;
  let inside = false;
  let mode = null;
  let interactive = false;
  let pressed = false;
  let pressStartedNative = false;
  let lastTarget = null;

  const applyVisibility = () => {
    root.classList.toggle("is-visible", inside && mode === "custom");
  };

  const setMode = (next) => {
    mode = next;
    html.classList.toggle("lwl-cursor-custom", next === "custom");
    applyVisibility();
  };

  const render = (now) => {
    frame = 0;
    root.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0)`;

    if (reducedMotion.matches) {
      plane.style.transform = `rotate(${REST_HEADING}deg)`;
      return;
    }

    drift.x = drift.x * 0.6 + pending.x * 0.4;
    drift.y = drift.y * 0.6 + pending.y * 0.4;
    pending.x = 0;
    pending.y = 0;

    if (Math.hypot(drift.x, drift.y) > MOVE_EPSILON) {
      movementHeading = toDegrees(Math.atan2(drift.y, drift.x));
      lastMoveAt = now;
    }

    const moving = now - lastMoveAt < IDLE_MS;
    const turn = normalizeAngle((moving ? movementHeading : REST_HEADING) - heading) * 0.16;
    heading += turn;

    const bankTarget = Math.max(-10, Math.min(10, turn * 4));
    bank += (bankTarget - bank) * 0.2;

    plane.style.transform = `rotate(${heading}deg) scaleY(${1 - Math.min(Math.abs(bank) / 40, 0.25)})`;

    const settled =
      !moving &&
      Math.abs(turn) < 0.02 &&
      Math.abs(bank) < 0.02 &&
      Math.hypot(drift.x, drift.y) < 0.05;
    if (!settled) frame = requestAnimationFrame(render);
  };

  const scheduleRender = () => {
    if (!frame) frame = requestAnimationFrame(render);
  };

  const playFold = () => {
    if (reducedMotion.matches || typeof svg.animate !== "function") return;

    foldAnimation?.cancel();
    foldAnimation = svg.animate(
      [
        { transform: "scale(1, 1) rotate(0deg)" },
        { transform: "scale(0.9, 0.8) rotate(-7deg)", offset: 0.4 },
        { transform: "scale(1, 1) rotate(0deg)" },
      ],
      { duration: 360, easing: "cubic-bezier(0.2, 0.7, 0.2, 1)" }
    );
  };

  const onPointerMove = (event) => {
    if (event.pointerType === "touch") {
      inside = false;
      applyVisibility();
      return;
    }

    if (!inside) {
      inside = true;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    }

    pending.x += event.clientX - pointer.x;
    pending.y += event.clientY - pointer.y;
    pointer.x = event.clientX;
    pointer.y = event.clientY;

    if (event.target !== lastTarget) {
      lastTarget = event.target;
      if (event.target instanceof Element) {
        const nextMode = resolveMode(event.target, pressed && pressStartedNative);
        setMode(nextMode);
        interactive =
          nextMode === "custom" && Boolean(event.target.closest(INTERACTIVE_SELECTOR));
        root.classList.toggle("is-interactive", interactive);
      }
    }

    applyVisibility();
    scheduleRender();
  };

  const onPointerDown = (event) => {
    if (event.pointerType === "touch" || event.button !== 0) return;

    pressed = true;
    pressStartedNative = mode === "native";
    if (!pressStartedNative) {
      root.classList.add("is-pressed");
      playFold();
    }
  };

  const onPointerRelease = () => {
    if (!pressed) return;

    pressed = false;
    pressStartedNative = false;
    lastTarget = null;
    root.classList.remove("is-pressed");
  };

  const onPointerOut = (event) => {
    if (event.relatedTarget) return;

    inside = false;
    applyVisibility();
  };

  plane.style.transform = `rotate(${REST_HEADING}deg)`;

  document.addEventListener("pointermove", onPointerMove, { passive: true });
  document.addEventListener("pointerdown", onPointerDown);
  document.addEventListener("pointerup", onPointerRelease);
  document.addEventListener("pointercancel", onPointerRelease);
  document.addEventListener("pointerout", onPointerOut);

  return () => {
    document.removeEventListener("pointermove", onPointerMove);
    document.removeEventListener("pointerdown", onPointerDown);
    document.removeEventListener("pointerup", onPointerRelease);
    document.removeEventListener("pointercancel", onPointerRelease);
    document.removeEventListener("pointerout", onPointerOut);

    cancelAnimationFrame(frame);
    foldAnimation?.cancel();

    html.classList.remove("lwl-cursor-custom");
    root.classList.remove("is-visible", "is-interactive", "is-pressed");
  };
}

function EngineeringCursor() {
  const rootRef = useRef(null);
  const planeRef = useRef(null);
  const svgRef = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia(FINE_POINTER_QUERY);
    let detach = null;

    const sync = () => {
      detach?.();
      detach = finePointer.matches
        ? attachCursor(rootRef.current, planeRef.current, svgRef.current)
        : null;
    };

    finePointer.addEventListener("change", sync);
    sync();

    return () => {
      finePointer.removeEventListener("change", sync);
      detach?.();
    };
  }, []);

  return (
    <div ref={rootRef} className="lwl-cursor" aria-hidden="true">
      <div ref={planeRef} className="lwl-cursor-plane">
        <svg
          ref={svgRef}
          className="lwl-cursor-svg"
          viewBox="-32 -20 40 40"
          focusable="false"
        >
          <path className="lwl-cursor-face-top" d="M0 0 L-23 -10 L-14 0 Z" />
          <path className="lwl-cursor-face-bottom" d="M0 0 L-14 0 L-23 10 Z" />
          <path className="lwl-cursor-crease" d="M0 0 L-14 0" />
        </svg>
      </div>
    </div>
  );
}

export default EngineeringCursor;
