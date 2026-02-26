import { useEffect, useRef } from "react";

/** Reusable hook — attaches an IntersectionObserver to reveal .sr elements */
export function useScrollReveal(deps: unknown[] = []) {
  useEffect(() => {
    const els = document.querySelectorAll(".sr");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("in"); }),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/** Parallax background on scroll */
export function useParallaxBg(ref: React.RefObject<HTMLElement>, speed = 0.4) {
  const bgRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const bg = ref.current?.querySelector<HTMLDivElement>(".parallax-bg");
    if (!bg) return;
    bgRef.current = bg;
    let raf = 0;
    const onScroll = () => {
      raf = requestAnimationFrame(() => {
        if (!ref.current || !bgRef.current) return;
        const rect = ref.current.getBoundingClientRect();
        const progress = -rect.top * speed;
        bgRef.current.style.transform = `translateY(${progress}px)`;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, [ref, speed]);
}
