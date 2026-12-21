/// <reference types="vite/client" />
import { useEffect, useRef, useState } from "react";

const media = `${import.meta.env.BASE_URL}media/`;

export function HeroScrollDemo() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      const element = video.current;
      if (!element) return;
      if (preference.matches) element.pause();
      else void element.play().catch(() => {});
    };
    apply();
    preference.addEventListener("change", apply);
    return () => preference.removeEventListener("change", apply);
  }, []);

  function toggleVideo() {
    const element = video.current;
    if (!element) return;
    if (element.paused) void element.play().catch(() => {});
    else element.pause();
  }

  return (
    <main>
      <section className="hero" aria-labelledby="hero-title">
        <img className="hero-poster" src={`${media}bay-poster.jpg`} alt="" />
        <video ref={video} className="hero-video" muted playsInline loop
          preload="metadata" poster={`${media}bay-poster.jpg`}
          onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
          aria-hidden="true">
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
        <div id="top" className="hero-content">
          <p className="eyebrow"><span className="line" /> Dubai, United Arab Emirates</p>
          <h1 id="hero-title">Business Bay<span>Bay Avenue</span></h1>
          <p className="intro">An urban address in the heart of Dubai. Discover the skyline, streets and everyday life of Bay Avenue.</p>
          <a href="#district" className="explore">Explore the district <span aria-hidden="true">↘</span></a>
        </div>
        <div className="hero-bottom">
          <div className="location"><span className="dot" /> Business Bay <span className="divider">/</span> Dubai</div>
          <button className="video-control" type="button" onClick={toggleVideo} aria-label={playing ? "Pause background video" : "Play background video"}>
            <span aria-hidden="true">{playing ? "Ⅱ" : "▶"}</span> {playing ? "Pause film" : "Play film"}
          </button>
        </div>
      </section>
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
