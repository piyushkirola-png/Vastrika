'use client';

import Image from 'next/image';
import Link from 'next/link';

const PromoStrip = () => {
  return (
    <section className="w-full">
      <Link href="/products" className="block w-full group">
        <div className="relative w-full overflow-hidden">
          <Image
            src="/assets/images/strip/banner-1.webp"
            alt="Special Collection"
            width={1920} 
            height={600} 
            className="block w-full h-auto transition-transform duration-700 group-hover:scale-105"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
        </div>
      </Link>
    </section>
  );
};

export default PromoStrip;