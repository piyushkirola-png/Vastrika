'use client';

import MarqueeStrip from './MarqueeStrip';
import HeroSlider from './HeroSlider';
import OccasionGrid from './OccasionGrid';
import DealsOfTheDay from './DealsOfTheDay';
import TrioBanner from './TrioBanner';
import NewArrivals from './NewArrivals';
import CategoriesSection from './CategoriesSection';
import PromoStrip from './PromoStrip';
import BestSellers from './BestSellers';

const HomepageInteractive = () => {
  return (
    <main>
      <MarqueeStrip />
      <HeroSlider />
      <OccasionGrid />
      <DealsOfTheDay />
      <TrioBanner />
      <NewArrivals />
      <CategoriesSection />
      <PromoStrip />

      <BestSellers />
    </main>
  );
};

export default HomepageInteractive;