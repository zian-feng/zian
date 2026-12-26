"use client";

import { type ComponentPropsWithoutRef, useEffect, useRef, useState } from "react";
import { enableTouchPreview } from "./enableTouchPreview";
import { enableTouchScrub } from "./enableTouchScrub";
import styles from "./minimap.module.css";

type Props = { sections: readonly (readonly [string, string])[] };

// Keep the section URL shareable without adding a Back step for each jump.
function jumpTo(heading: HTMLElement) {
  window.history.replaceState(window.history.state, "", "#" + heading.id);
  heading.focus({ preventScroll: true });
  heading.scrollIntoView({ block: "start" });
}

export function SectionLink(props: ComponentPropsWithoutRef<"a">) {
  return (
    <a
      {...props}
      onClick={event => {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const heading = document.getElementById(event.currentTarget.hash.slice(1));
        if (!heading) return;
        event.preventDefault();
        jumpTo(heading);
      }}
    />
  );
}

export default function Minimap({ sections }: Props) {
  const nav = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(0);
  const [focused, setFocused] = useState<number | null>(null);

  useEffect(() => {
    const rail = nav.current;
    if (!rail) return;

    const desktop = window.matchMedia("(any-hover: hover) and (any-pointer: fine)");
    let timeout: number | undefined;
    let nearEdge = false;

    function reveal() {
      rail?.toggleAttribute("data-visible", true);
      window.clearTimeout(timeout);
      timeout = window.setTimeout(() => rail?.removeAttribute("data-visible"), 2000);
    }

    // On wide screens the rail sits well inside the viewport edge.
    function trackEdge(event: PointerEvent) {
      if (event.pointerType === "touch") return;
      if (window.innerWidth - event.clientX > 48) return leaveEdge();
      if (!nearEdge && desktop.matches) {
        nearEdge = true;
        rail?.setAttribute("data-near", "");
      }
    }

    function leaveEdge() {
      if (!nearEdge) return;
      nearEdge = false;
      rail?.removeAttribute("data-near");
      reveal();
    }

    let disableTouch: (() => void) | undefined;
    function syncInput() {
      disableTouch?.();
      if (!rail) return;
      if (!desktop.matches) {
        disableTouch = enableTouchScrub(rail, reveal);
        return;
      }
      disableTouch = enableTouchPreview(rail, hash => {
        const heading = document.getElementById(hash.slice(1));
        if (heading) jumpTo(heading);
      });
    }

    syncInput();
    desktop.addEventListener("change", syncInput);
    window.addEventListener("scroll", reveal, { passive: true });
    window.addEventListener("pointermove", trackEdge);
    document.addEventListener("pointerleave", leaveEdge);
    window.addEventListener("blur", leaveEdge);
    return () => {
      desktop.removeEventListener("change", syncInput);
      disableTouch?.();
      window.clearTimeout(timeout);
      window.removeEventListener("scroll", reveal);
      window.removeEventListener("pointermove", trackEdge);
      document.removeEventListener("pointerleave", leaveEdge);
      window.removeEventListener("blur", leaveEdge);
    };
  }, []);

  useEffect(() => {
    const rail = nav.current;
    if (!rail || !("IntersectionObserver" in window)) return;

    // Observe whole sections so jumping past a heading still updates the rail.
    const blocks = sections.map(([id]) => document.getElementById(id)?.closest("section"));
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      const first = blocks.findIndex(block => block && visible.has(block));
      if (first !== -1) setCurrent(first);
    }, { rootMargin: "-96px 0px 0px" });

    const resize = new ResizeObserver(() => {
      observer.disconnect();
      visible.clear();
      if (rail.offsetWidth) {
        for (const block of blocks) if (block) observer.observe(block);
      }
    });
    resize.observe(rail);
    return () => {
      resize.disconnect();
      observer.disconnect();
    };
  }, [sections]);

  return (
    <nav
      ref={nav}
      aria-label="Paper sections"
      className={styles.minimap}
      onPointerEnter={event => {
        if (event.currentTarget.hasAttribute("data-scrub")) return;
        // Touch can emulate hover even when a trackpad is attached.
        event.currentTarget.toggleAttribute("data-touch", event.pointerType === "touch");
      }}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(null);
      }}
    >
      {sections.map(([id, label], index) => (
        <SectionLink
          key={id}
          href={`#${id}`}
          aria-current={index === current ? "location" : undefined}
          tabIndex={index === (focused ?? current) ? 0 : -1}
          data-subsection={id.startsWith("sec-") && id.split("-").length === 3 || undefined}
          onFocus={() => setFocused(index)}
          onKeyDown={event => {
            const last = sections.length - 1;
            const next = {
              ArrowUp: Math.max(0, index - 1),
              ArrowDown: Math.min(last, index + 1),
              Home: 0,
              End: last,
            }[event.key];
            if (next === undefined) return;
            event.preventDefault();
            nav.current?.querySelectorAll("a")[next].focus();
          }}
        >
          <span>{label}</span>
        </SectionLink>
      ))}
    </nav>
  );
}
