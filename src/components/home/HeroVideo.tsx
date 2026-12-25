'use client';

import React, { useEffect, useRef } from 'react';

// Inline video element for the full-screen hero. Muted + playsInline satisfies
// mobile autoplay rules; the effect nudges playback back on when a browser had
// held it (tab loaded in the background, or restored from the back-forward cache).
export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const tryPlay = () => {
      if (!video.paused) return;
      const started = video.play();
      if (started && typeof started.catch === 'function') started.catch(() => {});
    };
    const onVisible = () => {
      if (document.visibilityState === 'visible') tryPlay();
    };

    // The source is picked after mount, so a single play() can land before the
    // media is ready and be dropped — start again whenever the media is ready,
    // the tab returns into view, or the visitor first touches the page.
    video.addEventListener('loadedmetadata', tryPlay);
    video.addEventListener('canplay', tryPlay);
    document.addEventListener('visibilitychange', onVisible);
    window.addEventListener('pageshow', tryPlay);
    window.addEventListener('pointerdown', tryPlay, { once: true, passive: true });
    window.addEventListener('touchstart', tryPlay, { once: true, passive: true });
    window.addEventListener('keydown', tryPlay, { once: true });
    tryPlay();

    return () => {
      video.removeEventListener('loadedmetadata', tryPlay);
      video.removeEventListener('canplay', tryPlay);
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener('pageshow', tryPlay);
      window.removeEventListener('pointerdown', tryPlay);
      window.removeEventListener('touchstart', tryPlay);
      window.removeEventListener('keydown', tryPlay);
    };
  }, []);

  return (
    <video
      ref={ref}
      className="absolute inset-0 h-full w-full object-cover object-[70%_center] md:object-center"
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      poster="/images/hero_video_poster.jpg"
      aria-hidden="true"
      tabIndex={-1}
    >
      <source src="/videos/hero-540.mp4" type="video/mp4" media="(max-width: 767px)" />
      <source src="/videos/hero-720.mp4" type="video/mp4" media="(max-width: 1279px)" />
      <source src="/videos/hero.mp4" type="video/mp4" />
    </video>
  );
}
