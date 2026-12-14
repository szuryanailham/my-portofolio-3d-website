"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import aboutImage from "../../public/assets/about.png";
import "./about.css";

const intro = "Hi, I'm Ilham. Every website has two sides: the one people see, and the one that keeps it running.";
const words = intro.split(" ");

export default function About() {
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const title = heading.current!;
    let frame = 0;
    let visible = -1;

    function update() {
      frame = 0;
      const { top } = title.getBoundingClientRect();
      const start = window.innerHeight * 0.85;
      const remaining = document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
      const end = Math.max(window.innerHeight * 0.25, Math.min(196, start * 0.7), top - remaining + 1);
      const progress = Math.max(0, Math.min(1, (start - top) / (start - end)));
      const count = remaining <= 1 ? words.length : 1 + Math.floor(progress * (words.length - 1));
      if (count === visible) return;
      visible = count;
      Array.from(title.children).forEach((word, index) => {
        word.classList.toggle("pending", index >= count);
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
    <section className="about" id="story" aria-labelledby="story-title">
      <div className="about-content">
        <h2 id="story-title" ref={heading}>
          {words.map((word, index) => (
            <span key={index}>
              {word}{index < words.length - 1 ? " " : ""}
            </span>
          ))}
        </h2>
        <Image
          src={aboutImage}
          alt="Ilham crouching in front of an orange and black mural"
          sizes="(min-width: 1440px) 1200px, (min-width: 800px) 84vw, 88vw"
          loading="eager"
        />
        <div className="about-details">
          <p>On the front, I build responsive interfaces with React, Next.js, Vue and Tailwind CSS, from landing pages to full products.</p>
          <p>On the back, I design REST and gRPC services, database schemas and microservices with Go, Java Spring Boot and Node.js.</p>
        </div>
      </div>
    </section>
  );
}
