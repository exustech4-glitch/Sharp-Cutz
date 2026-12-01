"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { advanceHeroSlide, heroSlides } from "./hero-slides";
import styles from "./HeroSlideshow.module.css";

export default function HeroSlideshow() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(true);
  const photos = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(preference.matches);
    update();
    preference.addEventListener("change", update);
    const onVisibility = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      preference.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  useEffect(() => {
    const element = photos.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(Boolean(entry?.isIntersecting) && !document.hidden);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || reducedMotion || hovered || !visible) return;
    const timer = window.setInterval(() => setIndex((current) => advanceHeroSlide(current, 1)), 5500);
    return () => window.clearInterval(timer);
  }, [playing, reducedMotion, hovered, visible, index]);

  const active = heroSlides[index];
  if (!active) return null;

  function move(direction: number) {
    setPlaying(false);
    setIndex((current) => advanceHeroSlide(current, direction));
  }

  return (
    <>
      <div ref={photos} className={styles.photos}>
        {heroSlides.map((slide, position) => (
          <div key={slide.src} className={`${styles.slide} ${position === index ? styles.active : ""}`} aria-hidden={position !== index}>
            <Image src={slide.src} alt={slide.alt} fill sizes="100vw" preload={position === 0} loading={position === 0 ? undefined : "eager"} className={styles.photo} />
          </div>
        ))}
      </div>
      <div className={styles.controls} role="group" aria-label="Hero slideshow" onFocusCapture={(event) => { if (event.target instanceof HTMLElement && !event.target.closest("[data-rotation-control]")) setPlaying(false); }} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
        <span className={styles.counter} aria-live={playing && !reducedMotion ? "off" : "polite"} aria-atomic="true">
          <span className={styles.current}>{String(index + 1).padStart(2, "0")}</span> / 05
        </span>
        <span className={styles.label}>{active.label}</span>
        <div className={styles.actions}>
          {!reducedMotion && <button type="button" data-rotation-control className={styles.control} aria-label={playing ? "Pause slideshow" : "Play slideshow"} title={playing ? "Pause slideshow" : "Play slideshow"} onClick={() => setPlaying((current) => !current)}>
            {playing ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M9 5v14M15 5v14" /></svg> : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m8 5 11 7-11 7Z" /></svg>}
          </button>}
          <button type="button" className={styles.control} aria-label="Previous photo" title="Previous photo" onClick={() => move(-1)}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m14 6-6 6 6 6M8 12h13" /></svg></button>
          <button type="button" className={styles.control} aria-label="Next photo" title="Next photo" onClick={() => move(1)}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m10 6 6 6-6 6M3 12h13" /></svg></button>
        </div>
      </div>
    </>
  );
}