"use client";

import { useEffect, useRef } from "react";

export default function FooterEyes() {
  const eyes = useRef<SVGSVGElement>(null);
  const pupils = useRef<SVGGElement>(null);

  useEffect(() => {
    const face = eyes.current;
    const gaze = pupils.current;
    if (!face || !gaze) return;

    const motion = window.matchMedia(
      "(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)"
    );
    let visible = false;
    let frame = 0;
    let x = 0;
    let y = 0;

    const follow = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      x = event.clientX;
      y = event.clientY;
      if (frame) return;

      frame = requestAnimationFrame(() => {
        frame = 0;
        const rect = face.getBoundingClientRect();
        const dx = x - rect.left - rect.width / 2;
        const dy = y - rect.top - rect.height / 2;
        // Ease towards the centre when the pointer is close to the eyes.
        const distance = Math.hypot(dx, dy, 48);
        gaze.style.transform = `translate(${2 * dx / distance}px, ${3 * dy / distance}px)`;
      });
    };

    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      gaze.style.transform = "";
    };

    function sync() {
      if (visible && motion.matches) {
        window.addEventListener("pointermove", follow, { passive: true });
        document.addEventListener("pointerleave", reset);
        window.addEventListener("blur", reset);
      } else {
        window.removeEventListener("pointermove", follow);
        document.removeEventListener("pointerleave", reset);
        window.removeEventListener("blur", reset);
        reset();
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(face);
    motion.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
      visible = false;
      sync();
    };
  }, []);

  return (
    <svg
      ref={eyes}
      aria-hidden="true"
      width="24"
      height="16"
      viewBox="0 0 24 16"
      className="pointer-events-none fill-current opacity-65"
    >
      <rect x="1" y="2" width="9" height="12" rx="4.5" />
      <rect x="14" y="2" width="9" height="12" rx="4.5" />
      <g
        ref={pupils}
        className="fill-background motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-[cubic-bezier(.2,.8,.3,1.2)]"
      >
        <circle cx="5.5" cy="8" r="2.2" />
        <circle cx="18.5" cy="8" r="2.2" />
      </g>
    </svg>
  );
}
