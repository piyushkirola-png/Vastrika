'use client';
import Link from 'next/link';
import Image from 'next/image';

const OCCASIONS = [
  { id: 1, name: 'Wedding', slug: 'wedding', image: '/assets/images/occasions/wedding.png' },
  { id: 2, name: 'Night Out', slug: 'night-out', image: '/assets/images/occasions/night-out.png' },
  { id: 3, name: 'Workwear', slug: 'workwear', image: '/assets/images/occasions/workwear.png' },
  { id: 4, name: 'Gym', slug: 'gym', image: '/assets/images/occasions/gym.png' },
  { id: 5, name: 'Men Accessories', slug: 'men-accessories', image: '/assets/images/occasions/men-accessories.jpg' },
  { id: 6, name: 'Women Accessories', slug: 'women-accessories', image: '/assets/images/occasions/women-accessories.jpg' },
];

const OccasionGrid = () => {
  return (
    <section className="py-10 md:py-14 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-[#111111]">Shop By Occasion</h2>
          <Link href="/products" className="text-sm font-medium text-[#E63946] hover:text-[#C1121F] transition-colors">View All →</Link>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-4 md:gap-6 text-center">
          {OCCASIONS.map((occasion) => (
            <Link key={occasion.id} href={`/products/${occasion.slug}`} className="group flex flex-col items-center">
              <div className="relative w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 rounded-full overflow-hidden bg-[#F5F5F5] mb-3 shadow-sm group-hover:shadow-md transition-all group-hover:scale-105">
                <Image src={occasion.image} alt={occasion.name} fill className="object-cover" />
              </div>
              <h3 className="font-semibold text-sm md:text-base text-[#111111] group-hover:text-[#E63946] transition-colors">
                {occasion.name}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
export default OccasionGrid;