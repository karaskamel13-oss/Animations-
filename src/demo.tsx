/// <reference types="vite/client" />
import { useEffect, useRef } from "react";

const media = `${import.meta.env.BASE_URL}media/`;

export function HeroScrollDemo() {
  const track = useRef<HTMLDivElement>(null);
  const hero = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const wrapper = track.current;
    const panel = hero.current;
    const film = video.current;
    if (!wrapper || !panel || !film) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let progress = 0;
    let frame = 0;
    let active = true;
    const smooth = (a: number, b: number, n: number) => {
      const t = Math.max(0, Math.min(1, (n - a) / (b - a)));
      return t * t * (3 - 2 * t);
    };
    const tick = () => {
      if (!active) return;
      const bounds = wrapper.getBoundingClientRect();
      const distance = Math.max(1, wrapper.offsetHeight - window.innerHeight);
      const target = reduced.matches ? 0 : Math.max(0, Math.min(1, -bounds.top / distance));
      progress += (target - progress) * 0.12;
      if (Math.abs(target - progress) < 0.0005) progress = target;
      panel.style.setProperty("--progress", String(progress));
      panel.style.setProperty("--opening", String(1 - smooth(0.16, 0.25, progress)));
      panel.style.setProperty("--middle", String(smooth(0.32, 0.41, progress) * (1 - smooth(0.65, 0.73, progress))));
      panel.style.setProperty("--closing", String(smooth(0.80, 0.89, progress)));
      if (!reduced.matches && film.readyState >= 1 && Number.isFinite(film.duration) && !film.seeking) {
        const time = progress * Math.max(0, film.duration - 0.08);
        if (Math.abs(film.currentTime - time) > 0.035) film.currentTime = time;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => { active = false; cancelAnimationFrame(frame); };
  }, []);

  return (
    <main>
      <div className="film-track" ref={track} id="top">
        <section className="hero" ref={hero} aria-label="Business Bay, Bay Avenue">
          <img className="hero-poster" src={`${media}bay-poster.jpg`} alt="" />
          <video ref={video} className="hero-video" muted playsInline preload="auto"
            poster={`${media}bay-poster.jpg`} aria-hidden="true">
            <source src={`${media}business-bay.mp4`} type="video/mp4" />
          </video>
          <div className="hero-shade" aria-hidden="true" />
          <header className="topbar">
            <a className="brand" href="#top" aria-label="Bay Avenue home">
              <svg viewBox="0 0 38 38" fill="none" aria-hidden="true">
                <path d="M3 34V17L12 9V34M14 34V10L23 3V34M25 34V16L35 9V34M2 35H36" stroke="currentColor" strokeWidth="1.7" />
              </svg>
              <span>Bay Avenue<small>Dubai district guide</small></span>
            </a>
            <nav aria-label="Main navigation">
              <a href="#district">The district</a>
              <a className="nav-map" href="https://www.google.com/maps/search/?api=1&query=Bay+Avenue+Business+Bay+Dubai" target="_blank" rel="noreferrer">Map <span aria-hidden="true">↗</span></a>
            </nav>
          </header>
          <div className="hero-content">
            <div className="scene opening">
              <p className="eyebrow"><span className="line" /> Dubai, United Arab Emirates</p>
              <h1>Business Bay<span>Bay Avenue</span></h1>
              <p className="intro">An urban address in the heart of Dubai.</p>
            </div>
            <div className="scene middle" aria-hidden="true">
              <p className="eyebrow"><span className="line" /> The district</p>
              <p className="scene-title">Where the skyline<br /><em>meets the water.</em></p>
            </div>
            <div className="scene closing" aria-hidden="true">
              <p className="eyebrow"><span className="line" /> Bay Avenue</p>
              <p className="scene-title">Discover <em>the district.</em></p>
            </div>
          </div>
          <div className="hero-bottom">
            <div className="location"><span className="dot" /> Business Bay <span className="divider">/</span> Dubai</div>
            <a className="scroll-cue" href="#district">Scroll to explore <span aria-hidden="true">↓</span></a>
          </div>
          <div className="progress-line" aria-hidden="true" />
        </section>
      </div>
      <section id="district" className="district">
        <p className="section-label">01 / District overview</p>
        <h2>A neighborhood in the <em>city.</em></h2>
        <p className="district-intro">Bay Avenue sits within Business Bay, a modern Dubai district shaped by towers, retail and the nearby Dubai Water Canal.</p>
        <div className="details">
          <article><span>01</span><h3>Bay Avenue</h3><p>A retail destination with cafés and everyday services in the district.</p></article>
          <article><span>02</span><h3>City skyline</h3><p>High-rise architecture frames the streets and views toward Downtown Dubai.</p></article>
          <article><span>03</span><h3>Waterfront</h3><p>The Dubai Water Canal runs through the wider Business Bay area.</p></article>
        </div>
        <footer>Footage by <a href="https://www.pexels.com/video/business-bay-27607591/" target="_blank" rel="noreferrer">Abid Ali on Pexels ↗</a></footer>
      </section>
    </main>
  );
}
