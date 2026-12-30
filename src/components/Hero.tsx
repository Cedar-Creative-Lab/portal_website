"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import boutique from "@images/boutique.jpg";
import cafe from "@images/cafe.jpg";
import pilates from "@images/pilates.jpg";
import restaurant from "@images/restaurant.jpg";

/** `focus` is the part of the photo kept in view when a narrow screen crops it. */
const slides = [
  { image: pilates, label: "Wellness Studios", focus: "76% center" },
  { image: cafe, label: "Specialty Cafés", focus: "center" },
  { image: restaurant, label: "Restaurants", focus: "center 60%" },
  { image: boutique, label: "Boutiques", focus: "center" },
];

const SLIDE_MS = 6000;

export function Hero() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  // Slides are added one ahead of the visible one, so later photos don't slow the first paint.
  const [loaded, setLoaded] = useState(0);

  const goTo = (index: number) => {
    setCurrent(index);
    setLoaded((n) => Math.max(n, index + 1));
  };

  useEffect(() => {
    const preload = setTimeout(() => setLoaded((n) => Math.max(n, 1)), 2000);
    return () => clearTimeout(preload);
  }, []);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => goTo((current + 1) % slides.length), SLIDE_MS);
    return () => clearTimeout(timer);
  }, [current, paused]);

  return (
    <section className="hero" id="hero">
      {slides.map((slide, i) =>
        i <= loaded ? (
          <div key={slide.label} className={`hero-slide${i === current ? " active" : ""}`}>
            <Image
              src={slide.image}
              alt=""
              fill
              sizes="(max-aspect-ratio: 3/2) 170vh, 100vw"
              preload={i === 0}
              style={{ objectFit: "cover", objectPosition: slide.focus }}
            />
          </div>
        ) : null,
      )}
      <div className="hero-overlay" />
      <div className="hero-content">
        <p className="hero-eyebrow">Global Lifestyle &amp; Influencer Marketing</p>
        <h1 className="hero-title">
          Make it a<br />
          <em>Lifestyle</em>
        </h1>
        <p className="hero-sub">
          We help brands become part of the way people live — not just something they buy.
        </p>
        <div className="hero-btns">
          <Link href="/#contact" className="btn-light">Start a Project</Link>
          <Link href="/#services" className="btn-ghost-light">Our Services</Link>
        </div>
      </div>
      <div className="hero-controls">
        <button
          type="button"
          className="hero-pause"
          aria-label={paused ? "Play slideshow" : "Pause slideshow"}
          onClick={() => setPaused(!paused)}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
            <path d={paused ? "M2 1l9 5-9 5z" : "M2 1h2.5v10H2zM7.5 1H10v10H7.5z"} />
          </svg>
        </button>
        {slides.map((slide, i) => (
          <button
            key={slide.label}
            type="button"
            className={`hero-dot${i === current ? " active" : ""}`}
            aria-label={`Show slide ${i + 1}: ${slide.label}`}
            aria-current={i === current}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
      <div className="hero-label" key={current}>{slides[current].label}</div>
    </section>
  );
}
