'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface Slide {
  id: number;
  image: string;
  alt: string;
  link: string;
}

const slides: Slide[] = [
  { id: 1, image: '/assets/images/hero/background-1.png', alt: 'Hero 1', link: '/products' },
  { id: 2, image: '/assets/images/hero/background-2.webp', alt: 'Hero 2', link: '/products' },
  { id: 3, image: '/assets/images/hero/background-3.png', alt: 'Hero 3', link: '/products' },
  { id: 4, image: '/assets/images/hero/background-4.png', alt: 'Hero 4', link: '/products' },
  { id: 5, image: '/assets/images/hero/background-5.png', alt: 'Hero 5', link: '/products' },
];

const AUTO_PLAY_MS = 5000;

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
            {/* Wrapping the whole image in a Link makes the entire area clickable */}
            <Link href={slide.link} className="relative block w-full cursor-pointer">
              <Image
                src={slide.image}
                alt={slide.alt}
                width={1920}
                height={800}
                priority={i === 0}
                className="block w-full h-auto"
                sizes="100vw"
              />
            </Link>
          </div>
        ))}

        {/* Arrows */}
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

        {/* Counter + dots */}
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
                    ? 'w-5 sm:w-6 h-1.5 bg-[#E63946]'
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