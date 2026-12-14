"use client";

import { useEffect, useRef } from "react";
import "./contact.css";

const email = "szuryanalham000102@gmail.com";
const linkedin = "linkedin.com/in/ilhamsuryana";

export default function Contact() {
  const scene = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = scene.current!;
    const content = panel.current!;
    let frame = 0;

    function update() {
      frame = 0;
      const { top, height } = section.getBoundingClientRect();
      const bounds = content.getBoundingClientRect();
      const duration = height - bounds.height;
      const progress = duration > 0 ? Math.min(1, Math.max(0, (bounds.top - top) / duration)) : 1;
      const radius = Math.hypot(bounds.width / 2, bounds.height);
      content.style.setProperty("--intro-opacity", String(Math.max(0, 1 - progress * 3)));
      content.style.setProperty("--radius", `${radius * (0.12 + 0.9 * progress)}px`);
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    const observer = new ResizeObserver(schedule);
    observer.observe(content);
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
    };
  }, []);

  return (
    <section className="finale" ref={scene} aria-labelledby="contact-title">
      <div className="contact-panel" ref={panel}>
        <div className="contact-reveal">
          <div className="contact-content">
            <h2 id="contact-title">Got an idea?<br />Let’s build it.</h2>
            <div className="contact-links">
              <a href={`mailto:${email}`}>{email}</a>
              <a href={`https://${linkedin}`}>{linkedin}</a>
            </div>
          </div>
          <footer>
            <div>
              <strong>Ilham Suryana</strong>
              <span>Yogyakarta, Indonesia</span>
              <a href="#">Back to top ↑</a>
            </div>
          </footer>
        </div>
      </div>
      <div id="contact" aria-hidden="true" />
    </section>
  );
}
