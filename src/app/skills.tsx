"use client";

import { useEffect, useRef } from "react";
import "./skills.css";

const lines = [
  "React.js Next.js Vue.js Tailwind CSS AngularJS WordPress",
  "Node.js Go Java Spring Boot Laravel REST gRPC PostgreSQL",
];

const groups = {
  Languages: "Go, Java, JavaScript, TypeScript, C#, PHP",
  Frontend: "React.js, Next.js, Vue.js, AngularJS, Tailwind CSS, WordPress",
  Backend: "Node.js, Spring Boot, Laravel, REST, gRPC, JWT, microservices, distributed systems",
  Data: "PostgreSQL, MySQL, MongoDB, Redis",
  Infrastructure: "Linux, VPS, Docker, deployment, CI/CD",
  Practice: "OOP, design patterns, system design, Agile and Scrum, API testing",
};

export default function Skills() {
  const banner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rows = banner.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let lastY = window.scrollY;
    let direction = 1;
    let phase = 0;
    let visible = false;
    let previous = 0;
    let frame = 0;

    function animate(now: number) {
      const elapsed = Math.min(now - previous, 64);
      previous = now;
      // Each row contains two identical copies, so half its width is one loop.
      phase = (phase + direction * elapsed / 36000 + 1) % 1;
      rows.style.setProperty("--travel", `${phase * 50}%`);
      frame = requestAnimationFrame(animate);
    }

    function syncPlayback() {
      cancelAnimationFrame(frame);
      if (visible && !reduced.matches) {
        previous = performance.now();
        frame = requestAnimationFrame(animate);
      }
    }

    function onScroll() {
      const y = Math.max(0, window.scrollY);
      if (y !== lastY) direction = y > lastY ? 1 : -1;
      lastY = y;
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    });
    observer.observe(rows);
    window.addEventListener("scroll", onScroll, { passive: true });
    reduced.addEventListener("change", syncPlayback);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      reduced.removeEventListener("change", syncPlayback);
    };
  }, []);

  return (
    <section className="skills" aria-labelledby="skills-title">
      <h2 id="skills-title" className="sr-only">Skills</h2>
      <div className="skills-banner" ref={banner} aria-hidden="true">
        {lines.map((line) => (
          <div key={line}>
            <span>{line}</span>
            <span>{line}</span>
          </div>
        ))}
      </div>
      <dl>
        {Object.entries(groups).map(([title, skills]) => (
          <div key={title}>
            <dt>{title}</dt>
            <dd>{skills}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
