"use client";

import { useEffect, useRef } from "react";
import "./journey.css";

const chapters = [
  {
    dates: "2021 – 2025",
    title: "Bachelor of Informatics",
    organization: "Universitas Ahmad Dahlan, Yogyakarta. GPA 3.58 / 4.00.",
  },
  {
    dates: "Oct 2024 – Jan 2025",
    title: "Backend developer intern",
    organization: "PT Wesclic Neoteach Indonesia.",
    description: "Built features for SUMU Dashboard and Zendo with Laravel and Express.js.",
  },
  {
    dates: "Feb – Nov 2026",
    title: "Backend developer",
    organization: "PT Sayjacla Anak Muda Indonesia.",
    description: "Owned the Task Management and Exit Interview modules end to end. Developed and maintained 5 Go microservices in a multi-tenant HR SaaS used by 50+ companies.",
  },
];

export default function Journey() {
  const timeline = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = timeline.current!;
    const markers = list.querySelectorAll(".journey-marker");
    let frame = 0;

    function update() {
      frame = 0;
      const { top, height } = list.getBoundingClientRect();
      // Finish the line even when this is the last section on a tall screen.
      const remaining = document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
      const distance = Math.max(window.innerHeight * 0.66 - top, height - remaining);
      const progress = Math.min(1, Math.max(0, distance / height));
      const positions = Array.from(markers, (marker) => {
        const rect = marker.getBoundingClientRect();
        return rect.top + rect.height / 2 - top;
      });

      list.style.setProperty("--progress", String(progress));
      positions.forEach((position, index) => {
        list.children[index].classList.toggle("upcoming", position > distance);
      });
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <section id="journey" className="journey" aria-labelledby="journey-title">
      <div className="journey-content">
        <h2 id="journey-title">My journey</h2>
        <ol ref={timeline}>
          {chapters.map(({ dates, title, organization, description }) => (
            <li key={dates}>
              <span className="journey-marker" aria-hidden="true" />
              <span className="journey-date">{dates}</span>
              <div>
                <h3>{title}</h3>
                <p>{organization}</p>
                {description && <p>{description}</p>}
              </div>
            </li>
          ))}
        </ol>
        <p>Alongside: founder of Artoku, and remote fullstack developer for CV Cahaya Waskitha and Ruang Edit.</p>
      </div>
    </section>
  );
}
