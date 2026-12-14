"use client";

import { createPlane } from "./paper-plane";
import Image from "next/image";
import {
  Fragment,
  useEffect,
  useRef,
  type CSSProperties,
  type ReactNode,
} from "react";

const layers = [
  { name: "Data", tools: "PostgreSQL, Redis", image: "3-data.svg" },
  { name: "API", tools: "Go, Java, gRPC", image: "2-api.svg" },
  { name: "Interface", tools: "React, Next.js" },
];

const clamp = (value: number) => Math.max(0, Math.min(1, value));

export default function HeroLayers({ children }: { children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = track.current!;
    const stage = root.querySelector<HTMLElement>(".layer-stage")!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const plane = createPlane(
      stage.querySelector<SVGSVGElement>("svg")!.parentElement!,
    );
    let progress = 0;
    let target = 0;
    let frame = 0;

    function animate(time: number) {
      progress += (target - progress) * 0.14;
      if (Math.abs(target - progress) < 0.0005) progress = target;
      const ease = (n: number) => clamp(n) ** 2 * (3 - 2 * clamp(n));
      const gap =
        ease((progress - 0.08) / 0.24) * (1 - ease((progress - 0.46) / 0.2));
      root.style.setProperty("--tilt", String(ease(progress / 0.22)));
      root.style.setProperty("--gap", String(gap));
      const flying = progress > 0.67;
      stage.style.visibility = flying ? "hidden" : "visible";
      plane?.draw(time, progress);
      frame =
        progress !== target || flying ? requestAnimationFrame(animate) : 0;
    }

    function read() {
      const distance = root.offsetHeight - stage.offsetHeight;
      const offset =
        stage.getBoundingClientRect().top - root.getBoundingClientRect().top;
      target =
        motion.matches || !plane || !distance ? 0.4 : clamp(offset / distance);
      if (motion.matches) progress = target;
      if (!frame) frame = requestAnimationFrame(animate);
    }

    read();
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    motion.addEventListener("change", read);
    return () => {
      cancelAnimationFrame(frame);
      plane?.dispose();
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
      motion.removeEventListener("change", read);
    };
  }, []);

  return (
    <div className="layer-track" ref={track}>
      <div className="layer-stage">
        {layers.map(({ name, tools, image }, index) => (
          <Fragment key={name}>
            <div
              className="layer"
              style={{ "--level": 1 - index } as CSSProperties}
            >
              <div className="layer-face">
                {image ? (
                  <Image
                    src={`/assets/svg/${image}`}
                    alt=""
                    width={340}
                    height={340}
                    loading="eager"
                  />
                ) : (
                  children
                )}
              </div>
            </div>
            <div
              className="layer-label"
              style={{ "--level": 1 - index } as CSSProperties}
            >
              <strong>{name}</strong>
              {tools}
            </div>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
