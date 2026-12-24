"use client";
import { useEffect } from "react";

// Electric spark that flickers where you click a button or link.
export default function ClickFx() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    function onClick(e) {
      if (reduce.matches) return;
      const el = e.target.closest?.("button, a, [role=tab]");
      if (!el || el.disabled) return;
      let x = e.clientX;
      let y = e.clientY;
      if (!x && !y) {
        const r = el.getBoundingClientRect();
        x = r.left + r.width / 2;
        y = r.top + r.height / 2;
      }
      const bolt = document.createElement("span");
      bolt.className = "bolt";
      bolt.style.left = x + "px";
      bolt.style.top = y + "px";
      bolt.innerHTML =
        '<svg width="34" height="34" viewBox="0 0 24 24" fill="#c6ff00" aria-hidden="true"><path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z"/></svg>';
      document.body.appendChild(bolt);
      el.classList.add("fx-flash");
      setTimeout(() => {
        bolt.remove();
        el.classList.remove("fx-flash");
      }, 650);
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
