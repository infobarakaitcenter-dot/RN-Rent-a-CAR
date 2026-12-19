import { useState, useEffect, useCallback, useRef } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, ArrowRight } from 'lucide-react';
import { HERO_SLIDES, type HeroSlide } from '../data/fleetData';
import { ResilientImage } from './ResilientImage';

interface HeroSlideshowProps {
  onSlideAction: (slide: HeroSlide) => void;
}

const SLIDE_INTERVAL_MS = 6500;

export function HeroSlideshow({ onSlideAction }: HeroSlideshowProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setTimeout(goNext, SLIDE_INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [currentIndex, isPaused, goNext]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLSelectElement) {
        return;
      }
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 50) {
      if (delta < 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  };

  const activeSlide = HERO_SLIDES[currentIndex];

  return (
    <section
      aria-label="Featured vehicles and promotional offers"
      aria-roledescription="carousel"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full h-[540px] sm:h-[580px] lg:h-[650px] overflow-hidden bg-[#111318]"
    >
      {/* Slides background layer */}
      {HERO_SLIDES.map((slide, index) => {
        const isActive = index === currentIndex;
        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-700 ease-out ${
              isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            <div className={`h-full w-full ${isActive && !isPaused ? 'animate-ken-burns' : ''}`}>
              <ResilientImage
                src={slide.image}
                alt={slide.headline}
                fallbackLabel={slide.kicker}
                className={`h-full w-full object-cover ${slide.imagePosition ?? 'object-center'}`}
                loading="eager"
              />
            </div>

            {/* Measured scrim for crisp WCAG AA+ contrast */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#0B0E14]/90 via-[#0B0E14]/55 to-[#0B0E14]/15"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0B0E14]/75 via-transparent to-[#0B0E14]/25"
            />
          </div>
        );
      })}

      {/* Slide Content Overlay */}
      <div className="relative z-20 mx-auto flex h-full max-w-[1280px] flex-col justify-end px-5 pb-20 pt-16 sm:px-8 sm:pb-24 lg:justify-center lg:pb-20">
        <div
          key={activeSlide.id}
          className="max-w-2xl animate-slide-content"
        >
          <p className="text-sm font-medium tracking-wide text-white/85">
            {activeSlide.kicker}
          </p>

          <h1
            className="mt-3 font-display font-semibold tracking-tight text-white leading-[1.08]"
            style={{ fontSize: 'clamp(2.2rem, 4.4vw, 3.75rem)' }}
          >
            {activeSlide.headline}
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85 sm:text-[17px]">
            {activeSlide.subline}
          </p>

          <div className="mt-7 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
            <button
              type="button"
              onClick={() => onSlideAction(activeSlide)}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-white px-6 text-sm font-semibold text-[#111318] transition-colors duration-150 hover:bg-[#E4E7EC] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>{activeSlide.ctaLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <span className="text-sm font-medium text-white/85 num-tabular">
              {activeSlide.promoDetail}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Slideshow Controls & Progress Bars */}
      <div className="absolute inset-x-0 bottom-0 z-30">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-5 pb-6 sm:px-8 sm:pb-7">
          {/* Progress indicator bars */}
          <div className="flex flex-1 items-center gap-2.5 sm:gap-3 max-w-md">
            {HERO_SLIDES.map((slide, index) => {
              const isActive = index === currentIndex;
              const isPast = index < currentIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setCurrentIndex(index)}
                  aria-label={`Go to slide ${index + 1}: ${slide.kicker}`}
                  aria-current={isActive ? 'true' : undefined}
                  className="group relative py-3 flex-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <div className="h-[2.5px] w-full overflow-hidden rounded-full bg-white/30">
                    {isActive && (
                      <div
                        key={`${slide.id}-${isPaused ? 'paused' : 'playing'}`}
                        className={`h-full w-full bg-white ${
                          isPaused ? 'scale-x-100 opacity-90' : 'animate-slide-progress'
                        }`}
                      />
                    )}
                    {isPast && <div className="h-full w-full bg-white/75" />}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Numeric counter + Arrow / Pause controls */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="mr-2 hidden text-xs font-medium tracking-wider text-white/85 num-tabular sm:inline">
              0{currentIndex + 1} / 0{HERO_SLIDES.length}
            </span>

            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/25 bg-[#0B0E14]/35 text-white backdrop-blur-sm transition-colors hover:bg-white/20 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous slide"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/25 bg-[#0B0E14]/35 text-white backdrop-blur-sm transition-colors hover:bg-white/20 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next slide"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/25 bg-[#0B0E14]/35 text-white backdrop-blur-sm transition-colors hover:bg-white/20 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
