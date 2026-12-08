'use client';

const MarqueeStrip = () => {
  return (
    <div className="w-full bg-black text-white overflow-hidden py-2">
      <div className="animate-marquee whitespace-nowrap flex">
        {[...Array(10)].map((_, i) => (
          <span key={i} className="mx-4 text-xs sm:text-sm font-semibold tracking-widest uppercase">
            FLAT 20% OFF ON YOUR FIRST ORDER | USE CODE: WELCOME20
          </span>
        ))}
      </div>
    </div>
  );
};

export default MarqueeStrip;