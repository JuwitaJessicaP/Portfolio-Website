import { useEffect, type RefObject } from "react";

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Calls `fn` the first time `ref` is at least `threshold` visible, then stops
 * watching. Browsers without IntersectionObserver get `fn` right away so
 * nothing stays closed or hidden.
 */
export function useOnceInView(
  ref: RefObject<Element>,
  threshold: number,
  fn: () => void,
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      fn();
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          fn();
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
    // fn is intentionally read once on mount, like the original script
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, threshold]);
}
