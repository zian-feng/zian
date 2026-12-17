// Touch events stay on the original target while sliding, without pointer capture.
export function enableTouchPreview(rail: HTMLElement, navigate: (hash: string) => void) {
  const events = new AbortController();
  const options = { signal: events.signal };
  let cancel: (() => void) | undefined;

  rail.addEventListener("touchstart", start, { ...options, passive: true });
  rail.addEventListener("keydown", () => rail.removeAttribute("data-touch"), options);
  rail.addEventListener("contextmenu", event => {
    if (rail.hasAttribute("data-touch")) event.preventDefault();
  }, options);

  function start(event: TouchEvent) {
    cancel?.();
    if (event.touches.length !== 1) return;
    const origin = event.touches[0];
    const links = rail.querySelectorAll("a");
    const bounds = rail.getBoundingClientRect();
    const gesture = new AbortController();
    const listeners = { signal: gesture.signal };
    rail.setAttribute("data-touch", "");

    let selected: HTMLAnchorElement | undefined;
    let cancelled = false;
    let lastY = origin.clientY;
    const timer = window.setTimeout(() => preview(lastY), 250);

    function preview(y: number) {
      const index = Math.floor((y - bounds.top) * links.length / bounds.height);
      const next = links[Math.max(0, Math.min(links.length - 1, index))];
      if (selected === next) return;
      selected?.removeAttribute("data-preview");
      selected = next;
      selected.setAttribute("data-preview", "");
      navigator.vibrate?.(8);
    }

    function dismiss() {
      clearTimeout(timer);
      selected?.removeAttribute("data-preview");
    }

    function finish() {
      dismiss();
      gesture.abort();
      cancel = undefined;
    }

    function track(touch: Touch) {
      if (cancelled) return;
      const { clientX: x, clientY: y } = touch;
      lastY = y;
      if (x < bounds.left - 32 || x > bounds.right + 32 ||
          y < bounds.top - 16 || y > bounds.bottom + 16) {
        cancelled = true;
        dismiss();
      } else if (selected) {
        preview(y);
      } else if (Math.abs(y - origin.clientY) > 12) {
        // A deliberate vertical slide can start before the hold timer fires.
        clearTimeout(timer);
        preview(y);
      }
    }

    cancel = finish;
    rail.addEventListener("touchmove", move => {
      if (move.touches.length !== 1) return finish();
      track(move.touches[0]);
    }, { ...listeners, passive: true });

    rail.addEventListener("touchend", end => {
      const touch = end.changedTouches[0];
      if (touch.identifier !== origin.identifier) return finish();
      track(touch);
      // Leave ordinary taps to the real link. Only consume a drag or hold.
      if ((selected || cancelled) && end.cancelable) end.preventDefault();
      finish();
      if (selected && !cancelled) navigate(selected.hash);
    }, { ...listeners, passive: false });
    rail.addEventListener("touchcancel", finish, listeners);
    window.addEventListener("blur", finish, listeners);
    document.addEventListener("visibilitychange", finish, listeners);
  }

  return () => {
    cancel?.();
    events.abort();
  };
}
