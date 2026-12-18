import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { COMPANY_INFO } from '../data/company';

interface VideoHeroProps {
  videoSrc?: string;
}

export const VideoHero: React.FC<VideoHeroProps> = ({
  videoSrc = '/assets/videos/Home_Page_Video.mp4',
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.loop = true;
    video.volume = 1;
    video.setAttribute('playsinline', 'true');
    video.setAttribute('webkit-playsinline', 'true');

    const tryStartWithSound = async () => {
      if (document.visibilityState !== 'visible') return;
      try {
        video.muted = false;
        await video.play();
      } catch {
        video.muted = true;
        video.play().catch(() => {});
      }
    };

    tryStartWithSound();

    const unlockSoundOnFirstGesture = () => {
      if (video.muted) {
        video.muted = false;
        video.volume = 1;
        if (video.paused) {
          video.play().catch(() => {});
        }
      }
      if (!video.muted) {
        window.removeEventListener('click', unlockSoundOnFirstGesture);
        window.removeEventListener('touchstart', unlockSoundOnFirstGesture);
        window.removeEventListener('pointerdown', unlockSoundOnFirstGesture);
        window.removeEventListener('keydown', unlockSoundOnFirstGesture);
      }
    };

    const ensureContinuousPlay = () => {
      if (document.visibilityState !== 'visible') return;
      if (video.ended) {
        video.currentTime = 0;
      }
      if (video.paused || video.ended) {
        video.play().catch(() => {
          if (!video.muted) {
            video.muted = true;
            video.play().catch(() => {});
          }
        });
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        ensureContinuousPlay();
      }
    };

    window.addEventListener('click', unlockSoundOnFirstGesture, { passive: true });
    window.addEventListener('touchstart', unlockSoundOnFirstGesture, { passive: true });
    window.addEventListener('pointerdown', unlockSoundOnFirstGesture, { passive: true });
    window.addEventListener('keydown', unlockSoundOnFirstGesture, { passive: true });
    video.addEventListener('canplay', ensureContinuousPlay);
    video.addEventListener('loadeddata', ensureContinuousPlay);
    video.addEventListener('pause', ensureContinuousPlay);
    video.addEventListener('ended', ensureContinuousPlay);
    video.addEventListener('stalled', ensureContinuousPlay);
    window.addEventListener('pageshow', ensureContinuousPlay);
    window.addEventListener('focus', ensureContinuousPlay);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      window.removeEventListener('click', unlockSoundOnFirstGesture);
      window.removeEventListener('touchstart', unlockSoundOnFirstGesture);
      window.removeEventListener('pointerdown', unlockSoundOnFirstGesture);
      window.removeEventListener('keydown', unlockSoundOnFirstGesture);
      video.removeEventListener('canplay', ensureContinuousPlay);
      video.removeEventListener('loadeddata', ensureContinuousPlay);
      video.removeEventListener('pause', ensureContinuousPlay);
      video.removeEventListener('ended', ensureContinuousPlay);
      video.removeEventListener('stalled', ensureContinuousPlay);
      window.removeEventListener('pageshow', ensureContinuousPlay);
      window.removeEventListener('focus', ensureContinuousPlay);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [videoSrc]);

  return (
    <section
      aria-label="Rudra Overseas Hero"
      className="relative w-full h-[calc(100vh-4rem)] supports-[height:100svh]:h-[calc(100svh-4rem)] lg:h-[calc(100vh-72px)] lg:supports-[height:100svh]:h-[calc(100svh-72px)] min-h-[440px] sm:min-h-[520px] flex items-end overflow-hidden bg-[#EDE6D8]"
    >
      {/* Clear Full-Screen Video with Continuous Playback & Audio */}
      <div className="absolute inset-0 w-full h-full">
        <video
          ref={videoRef}
          src={videoSrc}
          autoPlay
          loop
          playsInline
          preload="auto"
          className="w-full h-full object-cover object-center"
        />

        {/* Measured bottom contrast scrim behind headline so video remains clear & text stays legible on phone/tablet/desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 sm:h-1/3 bg-gradient-to-t from-[#FAF5EC]/80 via-[#FAF5EC]/40 to-transparent"
        />
      </div>

      {/* Hero Editorial Foreground */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-16 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <h1 className="font-serif text-[2.25rem] sm:text-5xl md:text-6xl lg:text-[4.35rem] font-bold tracking-tight text-black drop-shadow-[0_1px_10px_rgba(255,255,255,0.92)] leading-[1.06]">
            RUDRA OVERSEAS
          </h1>

          <p className="mt-2.5 sm:mt-4 font-serif italic font-bold text-lg sm:text-2xl md:text-[1.75rem] text-black drop-shadow-[0_1px_8px_rgba(255,255,255,0.92)] leading-snug max-w-2xl">
            “{COMPANY_INFO.tagline}”
          </p>

          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
            <Link
              to="/products"
              className="inline-flex items-center justify-center gap-2.5 min-h-[44px] px-6 py-3.5 text-xs sm:text-sm font-bold tracking-wider uppercase bg-[#6E0D0D] text-white hover:bg-[#4F0808] transition-colors duration-200 whitespace-nowrap shrink-0 shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Explore Our Products</span>
              <ArrowRight className="w-4 h-4" strokeWidth={2} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
