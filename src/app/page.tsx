import Contact from "./contact";
import Skills from "./skills";
import { existsSync } from "node:fs";
import Work from "./work";
import Journey from "./journey";
import About from "./about";
import Image from "next/image";
import HeroLayers from "./hero-layers";
import LoadingCurtain from "./loading-curtain";

export default function Home() {
  const cvFile = "CV-Ilham-Suryana-Fullstack-Developer-7.pdf";
  const hasCV = existsSync(`public/${cvFile}`);
  const downloadLabel = (
    <>
      Download CV
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <path d="M8 1v10m-4-4 4 4 4-4M2 11v3h12v-3" />
      </svg>
    </>
  );

  return (
    <LoadingCurtain>
      <header>
        <nav className="navbar" aria-label="Main">
          <a className="brand" href="#">ILHAM SURYANA</a>
          <div className="nav-links">
            <a href="#story">Story</a>
            <a href="#journey">Journey</a>
            <a href="#work">Work</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>
      </header>
      <main>
        <section className="hero">
          <div className="hero-background">
            <Image
              src="/assets/background-hero.png"
              alt=""
              fill
              sizes="100vw"
              loading="eager"
            />
          </div>
          <div className="hero-copy">
            <h1>
              I design<br />
              what you<br />
              see.<br />
              I <span className="text-[#ff9500]">build</span> what<br />
              you don&apos;t.
            </h1>
            <p>
              Web designer and fullstack developer based in Yogyakarta. I build
              with React and Next.js up front, Go and Java behind.
            </p>
            <div className="hero-actions">
              <a href="#work">
                Visit Work
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                  <path d="M2 8h12m-5-5 5 5-5 5" />
                </svg>
              </a>
              {hasCV ? (
                <a href={`/${cvFile}`} download={cvFile}>{downloadLabel}</a>
              ) : (
                <button disabled title="CV not available yet">{downloadLabel}</button>
              )}
            </div>
          </div>
          <HeroLayers>
            <svg
              viewBox="0 0 340 286"
              role="img"
              aria-label="A web page layout in black, white and orange"
              fill="#0a0a0a"
            >
              <rect width="340" height="286" fill="white" />
              <path d="M28 28h56v6H28z M216 28h96v6h-96z" />
              <text x="28" y="124" fontFamily="Anton" fontSize="64">Aa</text>
              <path d="M114 70h198v6H114z M114 88h149v6H114z" />
              <rect x="114" y="106" width="99" height="20" fill="#ff9500" />
              <rect x="28" y="162" width="87" height="96" />
              <rect x="225" y="162" width="87" height="96" fill="#ebebeb" />
            </svg>
          </HeroLayers>
        </section>
        <About />
        <Journey />
        <Work />
        <Skills />
        <Contact />
      </main>
    </LoadingCurtain>
  );
}
