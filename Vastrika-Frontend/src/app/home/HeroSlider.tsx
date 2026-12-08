'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';

type Position =
  | 'top-right'
  | 'middle-left'
  | 'bottom-right'
  | 'bottom-left'
  | 'bottom-left-spaced';

interface Slide {
  id: number;
  image: string;
  alt: string;
  buttonText: string;
  link: string;
  buttonClass: string;
  position: Position;
  extraButtonClass?: string;
}

const slides: Slide[] = [
  {
    id: 1,
    image: '/assets/images/hero/background-1.webp',
    alt: 'Hero 1',
    buttonText: 'SHOP NOW',
    link: '/products',
    buttonClass:
      'bg-white text-[#1A1A2E] hover:bg-[#F4762D] hover:text-white',
    position: 'top-right',
  },
  {
    id: 2,
    image: '/assets/images/hero/background-2.webp',
    alt: 'Hero 2',
    buttonText: 'EXPLORE MORE',
    link: '/products',
    buttonClass:
      'bg-[#6B4226] text-white hover:bg-[#4E2F1B]',
    position: 'middle-left',
    extraButtonClass: 'rounded-full',
  },
  {
    id: 3,
    image: '/assets/images/hero/background-3.webp',
    alt: 'Hero 3',
    buttonText: 'DISCOVER NOW',
    link: '/products',
    buttonClass:
      'bg-white text-[#1A1A2E] hover:bg-[#F4762D] hover:text-white',
    position: 'bottom-right',
  },
  {
    id: 4,
    image: '/assets/images/hero/background-4.webp',
    alt: 'Hero 4',
    buttonText: 'SHOP THE EDIT',
    link: '/products',
    buttonClass:
      'bg-[#E8C77A] text-[#1A1A2E] hover:bg-[#D4AE56]',
    position: 'bottom-left-spaced',
  },
  {
    id: 5,
    image: '/assets/images/hero/background-5.webp',
    alt: 'Hero 5',
    buttonText: 'EXPLORE NOW',
    link: '/products',
    buttonClass:
      'bg-black text-white hover:bg-[#333]',
    position: 'bottom-left',
  },
];

const AUTO_PLAY_MS = 5000;

const positionClasses: Record<Position, string> = {
  'top-right':
    'absolute top-6 right-6 sm:top-8 sm:right-8 md:top-10 md:right-12',
  'middle-left':
    'absolute top-1/2 left-6 -translate-y-1/2 sm:left-8 md:left-12',
  'bottom-right':
    'absolute bottom-6 right-6 sm:bottom-8 sm:right-8 md:bottom-10 md:right-12',
  'bottom-left':
    'absolute bottom-6 left-6 sm:bottom-8 sm:left-8 md:bottom-10 md:left-12',
  'bottom-left-spaced':
    'absolute bottom-12 left-8 sm:bottom-16 sm:left-10 md:bottom-20 md:left-16',
};

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);

  const goTo = useCallback(
    (index: number) =>
      setCurrent(((index % slides.length) + slides.length) % slides.length),
    []
  );
  const next = useCallback(() => goTo(current + 1), [current, goTo]);
  const prev = useCallback(() => goTo(current - 1), [current, goTo]);

  useEffect(() => {
    const t = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length);
    }, AUTO_PLAY_MS);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative w-full overflow-hidden bg-[#0F0F14]">
      <div className="relative w-full">
        {slides.map((slide, i) => (
          <div
            key={slide.id}
            className={`transition-opacity duration-700 ${
              i === current
                ? 'opacity-100 z-10 relative'
                : 'opacity-0 z-0 absolute inset-0 pointer-events-none'
            }`}
          >
            <div className="relative w-full">
              <Image
                src={slide.image}
                alt={slide.alt}
                width={1920}
                height={800}
                priority={i === 0}
                className="block w-full h-auto"
                sizes="100vw"
              />

              {/* Per-slide button */}
              <div className={positionClasses[slide.position]}>
                <Link
                  href={slide.link}
                  className={`inline-flex items-center justify-center px-5 py-2.5 sm:px-7 sm:py-3 md:px-9 md:py-3.5 font-bold text-xs sm:text-sm md:text-base tracking-wider uppercase rounded-md shadow-lg transition-all duration-300 hover:scale-105 ${slide.buttonClass} ${slide.extraButtonClass ?? ''}`}
                >
                  {slide.buttonText}
                </Link>
              </div>
            </div>
          </div>
        ))}

        {/* Arrows — overlaid on the current slide */}
        <button
          onClick={prev}
          aria-label="Previous slide"
          className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 z-30 w-9 h-9 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-white/30 backdrop-blur text-white hover:bg-white/60 transition"
        >
          <svg className="w-4 h-4 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={next}
          aria-label="Next slide"
          className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 z-30 w-9 h-9 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-white/30 backdrop-blur text-white hover:bg-white/60 transition"
        >
          <svg className="w-4 h-4 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Counter + dots — bottom-center */}
        <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-1.5">
          <span className="text-white text-xs sm:text-sm font-semibold tracking-wide drop-shadow-md">
            {current + 1}/{slides.length}
          </span>
          <div className="flex items-center gap-1.5 sm:gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`transition-all duration-300 rounded-full ${
                  i === current
                    ? 'w-5 sm:w-6 h-1.5 bg-[#F4762D]'
                    : 'w-1.5 h-1.5 bg-white/70 hover:bg-white'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSlider;