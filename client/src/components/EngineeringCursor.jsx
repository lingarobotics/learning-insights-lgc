import { useEffect, useRef } from "react";

const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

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

function attachCursor(root, pulse) {
  const html = document.documentElement;
  const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY);

  const goal = { x: 0, y: 0 };
  const position = { x: 0, y: 0 };
  let frame = 0;
  let pulseAnimation = null;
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

  const follow = () => {
    if (reducedMotion.matches) {
      position.x = goal.x;
      position.y = goal.y;
    } else {
      position.x += (goal.x - position.x) * 0.25;
      position.y += (goal.y - position.y) * 0.25;
    }

    const settled =
      Math.abs(goal.x - position.x) < 0.1 && Math.abs(goal.y - position.y) < 0.1;
    if (settled) {
      position.x = goal.x;
      position.y = goal.y;
    }

    root.style.transform = `translate3d(${position.x}px, ${position.y}px, 0)`;
    frame = settled ? 0 : requestAnimationFrame(follow);
  };

  const playPulse = () => {
    if (reducedMotion.matches || typeof pulse.animate !== "function") return;

    pulseAnimation?.cancel();
    pulseAnimation = pulse.animate(
      [
        { transform: "scale(0.5)", opacity: 0.9 },
        { transform: "scale(2.4)", opacity: 0 },
      ],
      { duration: 520, easing: "cubic-bezier(0.2, 0.7, 0.2, 1)" }
    );
  };

  const onPointerMove = (event) => {
    if (event.pointerType === "touch") {
      inside = false;
      applyVisibility();
      return;
    }

    goal.x = event.clientX;
    goal.y = event.clientY;

    if (!inside) {
      inside = true;
      position.x = goal.x;
      position.y = goal.y;
    }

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
    if (!frame) frame = requestAnimationFrame(follow);
  };

  const onPointerDown = (event) => {
    if (event.pointerType === "touch" || event.button !== 0) return;

    pressed = true;
    pressStartedNative = mode === "native";
    if (!pressStartedNative) {
      root.classList.add("is-pressed");
      playPulse();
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
    pulseAnimation?.cancel();

    html.classList.remove("lwl-cursor-custom");
    root.classList.remove("is-visible", "is-interactive", "is-pressed");
  };
}

function EngineeringCursor() {
  const rootRef = useRef(null);
  const pulseRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const pulse = pulseRef.current;
    const finePointer = window.matchMedia(FINE_POINTER_QUERY);
    let detach = null;

    const sync = () => {
      detach?.();
      detach = finePointer.matches ? attachCursor(root, pulse) : null;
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
      <span ref={pulseRef} className="lwl-cursor-pulse" />
      <span className="lwl-cursor-frame">
        <span className="lwl-cursor-ring" />
        <span className="lwl-cursor-corner is-tl" />
        <span className="lwl-cursor-corner is-tr" />
        <span className="lwl-cursor-corner is-bl" />
        <span className="lwl-cursor-corner is-br" />
        <span className="lwl-cursor-dot" />
      </span>
    </div>
  );
}

export default EngineeringCursor;
