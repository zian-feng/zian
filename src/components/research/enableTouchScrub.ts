// Keep ordinary swipes native. Only take over the first move after a hold.
export function enableTouchScrub(rail: HTMLElement, reveal: () => void) {
  rail.setAttribute("data-scrub", "");
  let cancel: (() => void) | undefined;
  let track: ((event: TouchEvent) => void) | undefined;

  // Register before touchstart so Safari can deliver a cancelable first move.
  function move(event: TouchEvent) {
    track?.(event);
  }

  function start(event: TouchEvent) {
    cancel?.();
    if (event.touches.length !== 1) return;
    const { clientX: startX, clientY: startY, identifier } = event.touches[0];
    const threshold = 4;
    const gesture = new AbortController();
    const options = { signal: gesture.signal };
    let active = false;
    let frame = 0;
    let target = 0;
    let minTravel = 0;
    let startScroll = 0;
    let limit = 0;
    let top = 0;
    let bottom = 0;

    const timer = window.setTimeout(() => {
      const bounds = rail.getBoundingClientRect();
      top = bounds.top;
      bottom = bounds.bottom;
      limit = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      if (!limit) return finish();
      startScroll = Math.max(0, Math.min(limit, window.scrollY));
      target = startScroll;
      minTravel = Math.max(160, bounds.height * 0.5);
      active = true;
      rail.setAttribute("data-scrubbing", "");
    }, 150);

    function paint() {
      frame = 0;
      window.scrollTo({ top: target, behavior: "instant" });
    }

    function finish(event?: Event) {
      // Suppress the compatibility click Safari can send after a hold.
      if (active && event?.type === "touchend" && event.cancelable) event.preventDefault();
      if (frame) {
        cancelAnimationFrame(frame);
        if (event?.type === "touchend") paint();
      }
      clearTimeout(timer);
      gesture.abort();
      cancel = undefined;
      track = undefined;
      rail.removeAttribute("data-scrubbing");
      rail.removeAttribute("data-holding");
      if (active) reveal();
    }

    cancel = finish;
    rail.setAttribute("data-holding", "");
    track = move => {
      if (move.touches.length !== 1 || !move.cancelable) return finish();
      const touch = move.touches[0];
      if (touch.identifier !== identifier) return finish();
      if (!active) {
        if (Math.hypot(touch.clientX - startX, touch.clientY - startY) > threshold) finish();
        return;
      }

      move.preventDefault();
      // Use viewport coordinates throughout. Ignore finger jitter while holding.
      const dy = touch.clientY - startY;
      const delta = Math.sign(dy) * Math.max(0, Math.abs(dy) - threshold);
      const travel = dy < 0 ? startY - top : bottom - startY;
      const remaining = dy < 0 ? startScroll : limit - startScroll;
      const distance = Math.max(44, travel - threshold, minTravel * remaining / limit);
      const progress = Math.max(-1, Math.min(1, delta / distance));
      const next = startScroll + progress * remaining;
      if (next === target) return;
      target = next;
      if (!frame) frame = requestAnimationFrame(paint);
    };

    rail.addEventListener("touchend", finish, { ...options, passive: false });
    rail.addEventListener("touchcancel", finish, options);
    window.addEventListener("blur", finish, options);
    document.addEventListener("visibilitychange", finish, options);
  }

  rail.addEventListener("touchmove", move, { passive: false });
  rail.addEventListener("touchstart", start, { passive: true });
  return () => {
    cancel?.();
    rail.removeEventListener("touchstart", start);
    rail.removeEventListener("touchmove", move);
    rail.removeAttribute("data-scrub");
  };
}
