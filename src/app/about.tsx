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
          <p>I am a Web Designer and Fullstack Developer with 3 years of experience in building modern, visually engaging, and user-focused websites. I specialize in landing page design and development, focusing on creating intuitive interfaces, strong visual hierarchy, responsive layouts, and interactive user experiences.</p>
          <p>My technical expertise includes React.js, Next.js, GSAP, Three.js, and Tailwind CSS for frontend development, as well as Laravel, FastAPI, and Spring Boot for backend development. With experience in both software engineering and freelance web projects, I combine creative design thinking with solid technical skills to deliver websites that not only look great but also provide meaningful experiences for users and support business goals.</p>
        </div>
      </div>
    </section>
  );
}
