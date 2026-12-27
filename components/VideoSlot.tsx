'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, Maximize2 } from 'lucide-react';

export interface VideoSlotProps {
  /** Path to optimized WebM source (e.g. /videos/yuvaspetcare-preview.webm). Leave undefined when asset is not yet produced. */
  webmSrc?: string;
  /** Path to MP4 fallback source (e.g. /videos/yuvaspetcare-preview.mp4). */
  mp4Src?: string;
  /** WebP/PNG poster image path. */
  posterSrc?: string;
  title: string;
  className?: string;
  autoPlay?: boolean;
  loop?: boolean;
  showControls?: boolean;
  /** Procedural fallback rendered when video assets are not yet supplied or reduced-motion is enabled. */
  fallback?: React.ReactNode;
}

/**
 * Video-ready container supporting WebM + MP4, WebP posters, visibility-based playback,
 * accessible play/pause & fullscreen controls, and reduced-motion/missing-asset fallbacks.
 */
export default function VideoSlot({
  webmSrc,
  mp4Src,
  posterSrc,
  title,
  className = '',
  autoPlay = true,
  loop = true,
  showControls = true,
  fallback,
}: VideoSlotProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [reducedMotion, setReducedMotion] = useState(false);

  const hasVideoAsset = Boolean(webmSrc || mp4Src);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const raf = window.requestAnimationFrame(() => setReducedMotion(mq.matches));
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => {
      window.cancelAnimationFrame(raf);
      mq.removeEventListener('change', onChange);
    };
  }, []);

  useEffect(() => {
    if (!hasVideoAsset || !videoRef.current || reducedMotion) return;

    const video = videoRef.current;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && autoPlay) {
            video.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
          } else {
            video.pause();
            setIsPlaying(false);
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [hasVideoAsset, autoPlay, reducedMotion]);

  if (!hasVideoAsset || reducedMotion) {
    return (
      <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
        {fallback ?? (
          posterSrc ? (
            <img src={posterSrc} alt={title} className="w-full h-full object-cover" loading="lazy" />
          ) : null
        )}
      </div>
    );
  }

  const togglePlayback = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleFullscreen = () => {
    if (containerRef.current?.requestFullscreen) {
      containerRef.current.requestFullscreen().catch(() => {});
    }
  };

  return (
    <div ref={containerRef} className={`relative group overflow-hidden ${className}`}>
      <video
        ref={videoRef}
        className="w-full h-full object-cover"
        muted
        playsInline
        loop={loop}
        preload="metadata"
        poster={posterSrc}
        aria-label={title}
      >
        {webmSrc && <source src={webmSrc} type="video/webm" />}
        {mp4Src && <source src={mp4Src} type="video/mp4" />}
      </video>

      {showControls && (
        <div className="absolute bottom-3 right-3 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
          <button
            type="button"
            onClick={togglePlayback}
            aria-label={isPlaying ? `Pause ${title}` : `Play ${title}`}
            className="p-2 rounded-lg bg-void/80 backdrop-blur-md border border-subtle text-ink hover:text-cyan transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>
          <button
            type="button"
            onClick={handleFullscreen}
            aria-label={`Fullscreen ${title}`}
            className="p-2 rounded-lg bg-void/80 backdrop-blur-md border border-subtle text-ink hover:text-cyan transition-colors"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
