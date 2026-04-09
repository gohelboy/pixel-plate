"use client";

import { useEffect } from "react";
import { playTapSound, prefersReducedTapFeedback } from "@/lib/ui/tap-sound";

let lastPlay = 0;
const MIN_GAP_MS = 45;

function isInteractiveTarget(node) {
  if (!node || node.nodeType !== Node.ELEMENT_NODE) return null;
  const el = /** @type {Element} */ (node);

  const hit = el.closest(
    [
      "button",
      'a[href]:not([href=""])',
      '[role="button"]',
      '[role="tab"]',
      '[role="menuitem"]',
      '[role="switch"]',
      'input[type="submit"]',
      'input[type="button"]',
      'input[type="reset"]',
      'input[type="checkbox"]',
      'input[type="radio"]',
      "select",
      "label",
      "[data-tap-sound]",
    ].join(", "),
  );

  if (!hit) return null;
  if (hit.closest("[data-no-tap-sound]")) return null;

  if (
    hit.hasAttribute("disabled") ||
    hit.getAttribute("aria-disabled") === "true"
  ) {
    return null;
  }

  const tag = hit.tagName;
  if (tag === "INPUT") {
    const t = /** @type {HTMLInputElement} */ (hit).type;
    if (t === "hidden") return null;
  }

  if (hit.closest("[contenteditable=true]")) return null;

  return hit;
}

export function UiTapSound() {
  useEffect(() => {
    const onPointerDown = (event) => {
      if (event.button !== 0) return;
      if (prefersReducedTapFeedback()) return;

      const target = /** @type {EventTarget | null} */ (event.target);
      const interactive = isInteractiveTarget(target);
      if (!interactive) return;

      const now = performance.now();
      if (now - lastPlay < MIN_GAP_MS) return;
      lastPlay = now;

      playTapSound();
    };

    document.addEventListener("pointerdown", onPointerDown, true);
    return () => document.removeEventListener("pointerdown", onPointerDown, true);
  }, []);

  return null;
}
