'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface Category {
  id: number;
  name: string;
  slug: string;
  image: string;
}

const CATEGORIES: Category[] = [
  { id: 1, name: 'Men Accessories',   slug: 'men-accessories',   image: '/assets/images/categories/men-accessories.webp' },
  { id: 2, name: 'Men Apparel',       slug: 'men-apparel',       image: '/assets/images/categories/men-apparel.webp' },
  { id: 3, name: 'Men Footwear',      slug: 'men-footwear',      image: '/assets/images/categories/men-footwear.webp' },
  { id: 4, name: 'Women Accessories', slug: 'women-accessories', image: '/assets/images/categories/women-accessories.webp' },
  { id: 5, name: 'Women Apparel',     slug: 'women-apparel',     image: '/assets/images/categories/women-apparel.webp' },
  { id: 6, name: 'Women Footwear',    slug: 'women-footwear',    image: '/assets/images/categories/women-footwear.webp' },
];

const AUTO_PLAY_MS = 3500;

export default function CategoriesSection() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = CATEGORIES.length;
  const canSlide = total > 3;

  useEffect(() => {
    if (!canSlide || paused) return;
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % total);
    }, AUTO_PLAY_MS);
    return () => clearInterval(t);
  }, [canSlide, paused, total]);

  // Build a looping window of 3 visible items
  const visible = canSlide
    ? [0, 1, 2].map((offset) => CATEGORIES[(index + offset) % total])
    : CATEGORIES.slice(0, 3);

  const goNext = () => setIndex((i) => (i + 1) % total);
  const goPrev = () => setIndex((i) => (i - 1 + total) % total);

  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-[#1A1A2E]">
            Shop by Category
          </h2>
          <p className="text-[#7A7A7A] mt-2 text-sm md:text-base">
            Find the perfect decor for every space
          </p>
        </div>

        <div
          className="relative"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {canSlide && (
            <>
              <button
                onClick={goPrev}
                aria-label="Previous categories"
                className="absolute -left-3 md:-left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-white shadow-lg text-[#1A1A2E] hover:bg-[#F4762D] hover:text-white transition"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={goNext}
                aria-label="Next categories"
                className="absolute -right-3 md:-right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-white shadow-lg text-[#1A1A2E] hover:bg-[#F4762D] hover:text-white transition"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {visible.map((category, i) => (
              <Link
                key={`${category.id}-${i}`}
                href={`/products/${category.slug}`}
                className="group relative overflow-hidden rounded-xl bg-[#F0EDEA] transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                <div className="aspect-[4/3] relative">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <h3 className="text-white font-semibold text-lg md:text-xl tracking-wide">
                      {category.name}
                    </h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {canSlide && (
            <div className="flex items-center justify-center gap-2 mt-6">
              {CATEGORIES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  aria-label={`Go to category ${i + 1}`}
                  className={`transition-all duration-300 rounded-full ${
                    i === index
                      ? 'w-6 h-1.5 bg-[#F4762D]'
                      : 'w-1.5 h-1.5 bg-[#E8E4E0] hover:bg-[#F4762D]/60'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        <div className="text-center mt-8">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-[#F4762D] font-medium hover:text-[#D45A15] transition-colors"
          >
            <span>View All Categories</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}