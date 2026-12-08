'use client';
import Image from 'next/image';
import Link from 'next/link';

const CARDS = [
  { id: 1, title: 'Travel Wear', slug: 'travel-wear', image: '/assets/images/arrivals/travel-wear.jpg' },
  { id: 2, title: 'Sports Wear', slug: 'sports-wear', image: '/assets/images/arrivals/sports-wear.jpg' },
  { id: 3, title: 'Lounge Wear', slug: 'lounge-wear', image: '/assets/images/arrivals/lounge-wear.jpg' },
];

const TrioBanner = () => {
  return (
    <section className="py-10 md:py-14 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="font-heading text-2xl md:text-3xl font-bold text-[#111111] mb-6">Featured Collection</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {CARDS.map((card) => (
            <Link key={card.id} href={`/products/${card.slug}`} className="group relative h-[300px] md:h-[400px] overflow-hidden">
              {/* Background Image */}
              <Image src={card.image} alt="" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/20" />

              {/* Foreground Image Box */}
              <div className="absolute top-1/2 left-4 md:left-6 -translate-y-1/2 w-32 md:w-40 aspect-[3/4] border-[4px] border-white shadow-xl overflow-hidden z-10">
                <Image src={card.image} alt={card.title} fill className="object-cover" />
              </div>

              {/* Text Content */}
              <div className="absolute bottom-4 md:bottom-6 right-4 md:right-6 text-left z-10">
                <h3 className="font-heading text-2xl md:text-3xl font-bold text-white uppercase tracking-wide drop-shadow-md leading-tight">
                  {card.title.split(' ').map((word, i) => <span key={i} className="block">{word}</span>)}
                </h3>
                <div className="mt-3 inline-block bg-white text-black px-4 py-1.5 text-xs font-bold tracking-widest shadow-md">
                  SHOP NOW
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
export default TrioBanner;