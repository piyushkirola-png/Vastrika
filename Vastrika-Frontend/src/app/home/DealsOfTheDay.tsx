'use client';
import Link from 'next/link';
import Image from 'next/image';

const DEALS = [
  { id: 1, title: 'Men Jackets', slug: 'men-jackets', image: '/assets/images/deals/men-jacket.webp' },
  { id: 2, title: 'Women Jackets', slug: 'women-jackets', image: '/assets/images/deals/women-jacket.webp' },
  { id: 3, title: 'Men Hoodies', slug: 'men-hoodies', image: '/assets/images/deals/men-hoodie.png' },
  { id: 4, title: 'Women Hoodies', slug: 'women-hoodies', image: '/assets/images/deals/women-hoodie.jpg' },
];

const DealsOfTheDay = () => {
  return (
    <section className="py-10 md:py-14 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="font-heading text-2xl md:text-3xl font-bold text-[#111111] mb-6">Deals of the day</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {DEALS.map((deal) => (
            <Link key={deal.id} href={`/products/${deal.slug}`} className="group relative block bg-[#F5F5F5]">
              {/* Background Image with blur/scale */}
              <div className="absolute inset-0 overflow-hidden">
                <Image src={deal.image} alt="" fill className="object-cover blur-sm opacity-40 scale-110" />
              </div>

              {/* Foreground Content */}
              <div className="relative flex flex-col h-full z-10">
                <div className="p-2 sm:p-4 pb-0 flex-1">
                  <div className="relative w-full aspect-[3/4] border-[4px] border-white shadow-lg overflow-hidden">
                    <Image src={deal.image} alt={deal.title} fill className="object-cover" />
                  </div>
                </div>
                <div className="bg-white p-3 sm:p-4 text-left">
                  <h3 className="font-bold text-sm sm:text-base text-[#111111] uppercase tracking-wide">{deal.title}</h3>
                  <p className="text-xs text-[#111111] font-medium underline mt-1">SHOP NOW</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
export default DealsOfTheDay;