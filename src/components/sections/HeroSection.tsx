import type { FC } from 'react';
import { useEffect, useRef, useState } from 'react';
import { Container } from '@/components/layout';
import { useReveal } from '@/hooks/useReveal';

const VIDEO_FADE_DURATION = 900;
const HERO_VIDEOS = [
  '/videos/logistics.mp4',
  '/videos/energy.mp4',
  '/videos/agribusiness.mp4',
  '/videos/finance.mp4',
];

export const HeroSection: FC = () => {
  const reveal = useReveal<HTMLDivElement>();
  const [videoIndex, setVideoIndex] = useState(0);
  const [activeLayer, setActiveLayer] = useState(0);
  const [videoAvailable, setVideoAvailable] = useState(true);
  const [reduceMotion, setReduceMotion] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);
  const transitionStarted = useRef(false);
  const waitingForNext = useRef(false);
  const transitionTimer = useRef<number | null>(null);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setReduceMotion(preference.matches);
    preference.addEventListener('change', updatePreference);
    return () => preference.removeEventListener('change', updatePreference);
  }, []);

  useEffect(
    () => () => {
      if (transitionTimer.current !== null) window.clearTimeout(transitionTimer.current);
    },
    [],
  );

  const startTransition = () => {
    if (transitionStarted.current || reduceMotion) return;

    const outgoing = videoRefs.current[activeLayer];
    const incoming = videoRefs.current[1 - activeLayer];
    if (!outgoing || !incoming) return;
    if (incoming.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) {
      waitingForNext.current = true;
      return;
    }

    transitionStarted.current = true;
    waitingForNext.current = false;
    incoming.currentTime = 0;
    void incoming
      .play()
      .then(() => {
        setActiveLayer(1 - activeLayer);
        transitionTimer.current = window.setTimeout(() => {
          outgoing.pause();
          setVideoIndex((current) => (current + 1) % HERO_VIDEOS.length);
          transitionStarted.current = false;
        }, VIDEO_FADE_DURATION);
      })
      .catch((error: unknown) => {
        transitionStarted.current = false;
        console.error('Could not play the next hero video.', error);
        setVideoAvailable(false);
      });
  };

  return (
    <section className="group relative flex min-h-[100svh] items-end overflow-hidden bg-secondary pb-32 pt-28 text-inverse sm:pb-24">
      {videoAvailable &&
        [0, 1].map((layer) => {
          const isActive = layer === activeLayer;
          const clipIndex = (videoIndex + (isActive ? 0 : 1)) % HERO_VIDEOS.length;

          return (
            <video
              key={layer}
              ref={(element) => {
                videoRefs.current[layer] = element;
              }}
              src={HERO_VIDEOS[clipIndex]}
              autoPlay={isActive && !reduceMotion}
              muted
              playsInline
              preload="auto"
              aria-hidden="true"
              tabIndex={-1}
              onTimeUpdate={(event) => {
                if (
                  isActive &&
                  event.currentTarget.duration - event.currentTarget.currentTime <= 1.25
                ) {
                  startTransition();
                }
              }}
              onEnded={isActive ? startTransition : undefined}
              onCanPlay={() => {
                if (waitingForNext.current) startTransition();
              }}
              onError={(event) => {
                console.error('Could not load a hero video.', event.currentTarget.error);
                setVideoAvailable(false);
              }}
              className={`absolute inset-0 h-full w-full object-cover object-center motion-safe:transition-opacity motion-safe:duration-[900ms] motion-safe:ease-in-out ${
                isActive ? 'opacity-100' : 'opacity-0'
              }`}
            />
          );
        })}
      <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/25 to-black/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-black/10" />
      <Container className="relative z-base w-full">
        <div
          ref={reveal.ref}
          className={`motion-safe:transition-[opacity,transform,filter] motion-safe:duration-1000 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] ${
            reveal.visible ? 'translate-y-0 opacity-100 blur-0' : 'translate-y-8 opacity-0 blur-sm'
          }`}
        >
          <h1
            aria-label="Clarity to grow. Structure to execute."
            className="max-w-[1040px] font-display text-[clamp(2rem,8vw,3rem)] font-normal uppercase leading-[0.98] tracking-[-0.045em] sm:text-[clamp(3.5rem,6.1vw,5rem)]"
          >
            <span className="block">Clarity to grow.</span>
            <span className="mt-1 block text-white/60">Structure to execute.</span>
          </h1>
        </div>
      </Container>
      <a
        href="#trusted-by"
        className="group/scroll absolute bottom-7 right-5 z-base inline-flex flex-col items-center gap-1.5 text-sm font-normal leading-4 text-white transition-colors hover:text-white/75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:bottom-10 sm:right-10 sm:gap-2 sm:text-base sm:leading-[18px]"
      >
        <span className="grid h-11 w-11 place-items-center rounded-full border-2 border-white sm:h-12 sm:w-12">
          <svg
            viewBox="0 0 24 32"
            className="h-6 w-[18px] motion-safe:animate-bounce sm:h-7 sm:w-5"
            aria-hidden="true"
          >
            <path d="M4 1h16l-8 9zM4 11h16l-8 9zM4 21h16l-8 9z" fill="currentColor" />
          </svg>
        </span>
        <span>Scroll down</span>
      </a>
    </section>
  );
};