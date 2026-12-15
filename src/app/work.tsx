"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import artoku from "../../public/assets/porto/artoku-project.png";
import cahaya from "../../public/assets/porto/cahaya-waskitha.png";
import kantorku from "../../public/assets/porto/kantorku.png";
import pixelCraft from "../../public/assets/porto/agency-creative.png";
import "./work.css";

const projects = [
  [artoku, "Founder and software engineer", "Artoku", "My own personal finance assistant: transactions, cash flow, spending and savings analytics. Java 21, Spring Boot, PostgreSQL, Next.js, Docker.", "https://www.myartoku.com/"],
  [pixelCraft, "Creative studio", "PixelCraft", "A landing page for a creative studio that helps brands stand out.", "https://landing-page-creative-agency.vercel.app/"],
  [kantorku, "client companies", "Multi-tenant HR SaaS", "Task management and employee exit interviews on Go microservices.", "https://kantorku.id/"],
  [cahaya, "CV Cahaya Waskitha", "Websites and CMS", "SEO-friendly, responsive sites for CV Cahaya Waskitha clients. WordPress, Laravel, Next.js.", "https://www.cahayawaskithajogja.com/"],
] as const;

const last = projects.length - 1;

export default function Work() {
  const track = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const section = track.current!;
    const stage = panel.current!;
    const cards = stage.querySelectorAll<HTMLElement>("article");
    let frame = 0;

    function update() {
      frame = 0;
      const distance = section.offsetHeight - stage.offsetHeight;
      if (distance <= 0) {
        cards.forEach((card) => card.removeAttribute("style"));
        return;
      }
      const offset = stage.getBoundingClientRect().top - section.getBoundingClientRect().top;
      const position = Math.min(1, Math.max(0, offset / distance)) * last;
      setActive(Math.round(position));
      cards.forEach((card, index) => {
        const offset = index - position;
        const angle = Math.max(-90, Math.min(90, offset * 22));
        const edge = Math.min(1, Math.abs(offset));
        card.style.transform = `rotate(${angle}deg)`;
        card.style.zIndex = String(Math.round(90 - Math.abs(angle)));
        card.style.setProperty("--scale", String(1 - edge * .18));
        card.style.opacity = String(Math.max(0, 1 - edge * .32 - Math.max(0, Math.abs(offset) - 1.3) / .875));
      });
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    const observer = new ResizeObserver(schedule);
    observer.observe(section);
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  function goTo(index: number) {
    const section = track.current!;
    const stage = panel.current!;
    const start = window.scrollY + section.getBoundingClientRect().top - parseFloat(getComputedStyle(stage).top);
    const distance = section.offsetHeight - stage.offsetHeight;
    window.scrollTo({ top: start + distance * index / last, behavior: "smooth" });
  }

  return (
    <section id="work" ref={track} aria-labelledby="work-title">
      <div ref={panel} className="work-panel">
        <div className="work-heading">
          <h2 id="work-title">Selected work</h2>
          <div className="work-controls">
            <button aria-label="Previous project" disabled={!active} onClick={() => goTo(active - 1)}>←</button>
            <button aria-label="Next project" disabled={active === last} onClick={() => goTo(active + 1)}>→</button>
          </div>
        </div>
        <div className="projects">
          {projects.map(([image, subtitle, title, description, url]) => (
            <article key={title}>
              <a href={url} target="_blank" rel="noopener noreferrer">
                <Image
                  src={image}
                  alt={`Visit ${title} at ${new URL(url).hostname} (opens in a new tab)`}
                  sizes="(min-width: 800px) 40vw, 74vw"
                  loading="eager"
                />
              </a>
              <div className="work-static">
                <h3>{title}</h3>
                <p>{subtitle}</p>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="work-caption">
          <span>0{active + 1} / 0{projects.length}</span>
          <h3>{projects[active][2]}</h3>
          <p>{projects[active][3]}</p>
        </div>
      </div>
    </section>
  );
}
