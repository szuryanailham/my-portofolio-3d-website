"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export default function LoadingCurtain({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const controller = new AbortController();
    const pageLoaded = new Promise<void>((resolve) => {
      if (document.readyState === "complete") resolve();
      else window.addEventListener("load", () => resolve(), {
        once: true,
        signal: controller.signal,
      });
    });

    const assets = [
      pageLoaded,
      document.fonts.ready,
      ...Array.from(document.images, (image) => image.decode()),
    ];
    let completed = 0;
    function markComplete() {
      completed += 1;
    }
    // A failed request should allow the browser's fallback to appear.
    for (const asset of assets) {
      asset.then(markComplete, markComplete);
    }

    const start = performance.now();
    let frame: number;
    let reveal: number;
    function tick(now: number) {
      const elapsed = now - start;
      const ready = completed === assets.length || elapsed >= 12000;
      const target = ready ? 100 : Math.floor(100 * completed / assets.length);
      const value = reduced ? target : Math.min(target, Math.floor(elapsed / 18));
      setProgress(value);
      if (value === 100) {
        reveal = window.setTimeout(() => setOpen(true), reduced ? 0 : 1500);
      } else {
        frame = requestAnimationFrame(tick);
      }
    }
    frame = requestAnimationFrame(tick);
    return () => {
      controller.abort();
      cancelAnimationFrame(frame);
      clearTimeout(reveal);
    };
  }, []);

  return (
    <>
      <div inert={!open}>{children}</div>
      {open && <ScrollProgress />}
      {!open && (
        <div className="curtain" role="progressbar" aria-label="Loading portfolio"
          aria-valuenow={progress}
          onAnimationEnd={(event) => {
            if (event.animationName === "lift-curtain") setOpen(true);
          }}
        >
          <span className="counter">{progress}</span>
          <span className="bar" style={{ transform: `scaleX(${progress / 100})` }} />
        </div>
      )}
    </>
  );
}

function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = bar.current!;
    const root = document.documentElement;

    function update() {
      const range = root.scrollHeight - root.clientHeight;
      const progress = range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 1;
      element.style.transform = `scaleX(${progress})`;
      element.setAttribute("aria-valuenow", String(Math.floor(progress * 100)));
    }

    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div ref={bar} className="scroll-progress" role="progressbar"
      aria-label="Page scroll progress" aria-valuenow={0} />
  );
}
