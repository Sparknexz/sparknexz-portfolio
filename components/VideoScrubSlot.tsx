'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export interface VideoScrubSlotProps {
  /** Optional WebM/MP4 video source for scroll-scrubbed playback. */
  webmSrc?: string;
  mp4Src?: string;
  /** Optional ordered frame URLs for canvas image-sequence scrubbing. */
  frameUrls?: string[];
  posterSrc?: string;
  title: string;
  className?: string;
  fallback?: React.ReactNode;
}

/**
 * Scroll-scrubbed video & image-sequence component.
 * Maps GSAP ScrollTrigger progress (forward & reverse) to video.currentTime
 * or canvas frames, throttling seek requests and falling back cleanly on mobile/reduced-motion
 * or when media assets have not yet been supplied.
 */
export default function VideoScrubSlot({
  webmSrc,
  mp4Src,
  frameUrls,
  posterSrc,
  title,
  className = '',
  fallback,
}: VideoScrubSlotProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [reducedOrMobile, setReducedOrMobile] = useState(false);

  const hasFrames = Boolean(frameUrls && frameUrls.length > 0);
  const hasVideo = Boolean(webmSrc || mp4Src);

  useEffect(() => {
    const update = () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const isMobile = window.innerWidth < 768;
      setReducedOrMobile(prefersReduced || isMobile);
    };
    const raf = window.requestAnimationFrame(update);
    window.addEventListener('resize', update);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', update);
    };
  }, []);

  // Scroll-scrubbed HTML5 video playback
  useEffect(() => {
    if (reducedOrMobile || !hasVideo || hasFrames) return;
    const container = containerRef.current;
    const video = videoRef.current;
    if (!container || !video) return;

    let lastSeekTime = -1;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: container,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          if (!video.duration || Number.isNaN(video.duration)) return;
          const targetTime = self.progress * video.duration;
          // Throttle excessive seek calls
          if (Math.abs(targetTime - lastSeekTime) > 0.04) {
            video.currentTime = targetTime;
            lastSeekTime = targetTime;
          }
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedOrMobile, hasVideo, hasFrames]);

  // Scroll-scrubbed canvas image sequence
  useEffect(() => {
    if (reducedOrMobile || !hasFrames || !frameUrls) return;
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx2d = canvas.getContext('2d');
    if (!ctx2d) return;

    const images = frameUrls.map((src) => {
      const img = new Image();
      img.src = src;
      return img;
    });

    const drawFrame = (index: number) => {
      const img = images[index];
      if (!img || !img.complete) return;
      ctx2d.clearRect(0, 0, canvas.width, canvas.height);
      ctx2d.drawImage(img, 0, 0, canvas.width, canvas.height);
    };

    if (images[0]) {
      images[0].onload = () => drawFrame(0);
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: container,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          const idx = Math.min(
            Math.floor(self.progress * images.length),
            images.length - 1
          );
          drawFrame(idx);
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedOrMobile, hasFrames, frameUrls]);

  if ((!hasVideo && !hasFrames) || reducedOrMobile) {
    return (
      <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
        {fallback ??
          (posterSrc ? (
            <img src={posterSrc} alt={title} className="w-full h-full object-cover" loading="lazy" />
          ) : null)}
      </div>
    );
  }

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      {hasFrames ? (
        <canvas
          ref={canvasRef}
          width={1280}
          height={720}
          aria-label={title}
          className="w-full h-full object-cover"
        />
      ) : (
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          muted
          playsInline
          preload="auto"
          poster={posterSrc}
          aria-label={title}
        >
          {webmSrc && <source src={webmSrc} type="video/webm" />}
          {mp4Src && <source src={mp4Src} type="video/mp4" />}
        </video>
      )}
    </div>
  );
}
