"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { CaseImage } from "@/content/cases";

const pad = (n: number) => String(n).padStart(2, "0");

const stepOf = (track: HTMLElement) => {
  const [first, second] = track.children as HTMLCollectionOf<HTMLElement>;
  return second.offsetLeft - first.offsetLeft;
};
const scrollToImage = (track: HTMLElement, index: number, behavior: ScrollBehavior) =>
  track.scrollTo({ left: index * stepOf(track), behavior });

/** Endless gallery: the images are repeated once off-screen, and the scroll position wraps around. */
export function Gallery({ images }: { images: CaseImage[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const indexRef = useRef(0);
  const [shown, setShown] = useState(0);
  const total = images.length;

  const move = (direction: 1 | -1) => {
    const track = trackRef.current!;
    let index = indexRef.current;
    if (index + direction < 0) scrollToImage(track, (index += total), "instant");
    if (index + direction > total) scrollToImage(track, (index -= total), "instant");
    index += direction;
    indexRef.current = index;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    scrollToImage(track, index, reduced ? "instant" : "smooth");
    setShown(index % total);
  };

  useEffect(() => {
    const track = trackRef.current!;
    let settle: ReturnType<typeof setTimeout>;
    const onScroll = () => {
      clearTimeout(settle);
      settle = setTimeout(() => {
        let index = Math.round(track.scrollLeft / stepOf(track));
        if (index >= total) scrollToImage(track, (index -= total), "instant");
        indexRef.current = index;
        setShown(index);
      }, 140);
    };
    const onResize = () => scrollToImage(track, indexRef.current, "instant");
    track.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      clearTimeout(settle);
      track.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [total]);

  return (
    <div className="gallery reveal">
      <div className="gallery-bar">
        <div className="gallery-count" aria-live="polite">{pad(shown + 1)} / {pad(total)}</div>
        <div className="gallery-btns">
          <button type="button" className="gallery-btn" aria-label="Previous image" onClick={() => move(-1)}>
            <Arrow d="M15 9H3M8 4L3 9l5 5" />
          </button>
          <button type="button" className="gallery-btn" aria-label="Next image" onClick={() => move(1)}>
            <Arrow d="M3 9h12M10 4l5 5-5 5" />
          </button>
        </div>
      </div>
      <div className="gallery-track" ref={trackRef}>
        {[...images, ...images].map((image, i) => (
          <Image
            key={i}
            src={image.src}
            alt={i < total ? image.alt : ""}
            aria-hidden={i >= total || undefined}
            sizes="(max-width: 640px) 90vw, (max-width: 1000px) 50vw, 33vw"
          />
        ))}
      </div>
    </div>
  );
}

function Arrow({ d }: { d: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}
