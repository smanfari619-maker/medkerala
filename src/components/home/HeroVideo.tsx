'use client';

import React, { useEffect, useRef, useState } from 'react';

type NetworkConnection = {
  saveData?: boolean;
  effectiveType?: string;
};

// Responsive AVIF/WebP poster renders immediately so mobile doesn't block
// first paint on the 859 KB MP4. The video attaches after window load / idle
// and fades in once playing, skipping download on reduced-motion or save-data.
export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const connection = (navigator as Navigator & { connection?: NetworkConnection }).connection;
    const saveData = Boolean(connection?.saveData);
    const slowConnection =
      connection?.effectiveType === '2g' || connection?.effectiveType === 'slow-2g';

    if (prefersReducedMotion || saveData || slowConnection) return;

    const pickSrc = () => {
      if (window.innerWidth <= 767) return '/videos/hero-540.mp4';
      if (window.innerWidth <= 1279) return '/videos/hero-720.mp4';
      return '/videos/hero.mp4';
    };

    const tryPlay = () => {
      if (!video.src || !video.paused) return;
      const started = video.play();
      if (started && typeof started.catch === 'function') started.catch(() => {});
    };

    const onVisible = () => {
      if (document.visibilityState === 'visible') tryPlay();
    };

    const onPlaying = () => setVideoReady(true);

    let cancelled = false;
    let idleId: number | undefined;
    let timerId: ReturnType<typeof setTimeout> | undefined;

    const startVideo = () => {
      if (cancelled || video.src) return;
      video.src = pickSrc();
      video.load();
      tryPlay();
    };

    const scheduleVideo = () => {
      if (typeof window.requestIdleCallback === 'function') {
        idleId = window.requestIdleCallback(startVideo, { timeout: 1500 });
      } else {
        timerId = setTimeout(startVideo, 200);
      }
    };

    video.addEventListener('loadedmetadata', tryPlay);
    video.addEventListener('canplay', tryPlay);
    video.addEventListener('playing', onPlaying);
    document.addEventListener('visibilitychange', onVisible);
    window.addEventListener('pageshow', tryPlay);
    window.addEventListener('pointerdown', tryPlay, { once: true, passive: true });
    window.addEventListener('touchstart', tryPlay, { once: true, passive: true });
    window.addEventListener('keydown', tryPlay, { once: true });

    if (document.readyState === 'complete') {
      scheduleVideo();
    } else {
      window.addEventListener('load', scheduleVideo, { once: true });
    }

    return () => {
      cancelled = true;
      window.removeEventListener('load', scheduleVideo);
      if (idleId !== undefined && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleId);
      }
      if (timerId !== undefined) clearTimeout(timerId);
      video.removeEventListener('loadedmetadata', tryPlay);
      video.removeEventListener('canplay', tryPlay);
      video.removeEventListener('playing', onPlaying);
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener('pageshow', tryPlay);
      window.removeEventListener('pointerdown', tryPlay);
      window.removeEventListener('touchstart', tryPlay);
      window.removeEventListener('keydown', tryPlay);
    };
  }, []);

  return (
    <>
      <picture aria-hidden="true" className="absolute inset-0 h-full w-full">
        <source
          type="image/avif"
          srcSet="/images/hero_video_poster-768.avif 768w, /images/hero_video_poster-1280.avif 1280w"
          sizes="100vw"
        />
        <source
          type="image/webp"
          srcSet="/images/hero_video_poster-768.webp 768w, /images/hero_video_poster-1280.webp 1280w"
          sizes="100vw"
        />
        <img
          src="/images/hero_video_poster.jpg"
          alt=""
          width={1920}
          height={1080}
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          className="h-full w-full object-cover object-[70%_center] md:object-center"
        />
      </picture>

      <video
        ref={ref}
        className={`absolute inset-0 h-full w-full object-cover object-[70%_center] transition-opacity duration-500 md:object-center ${
          videoReady ? 'opacity-100' : 'opacity-0'
        }`}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
      />
    </>
  );
}
