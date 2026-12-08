'use client';

import HeroSlider from './HeroSlider';
import OccasionGrid from './OccasionGrid';
import DealsOfTheDay from './DealsOfTheDay';
import HeroBanner2 from './HeroBanner2';
import NewArrivals from './NewArrivals';
import CategoriesSection from './CategoriesSection';
import BestSellers from './BestSellers';

const HomepageInteractive = () => {
  return (
    <main>
      <HeroSlider />
      <OccasionGrid />
      <DealsOfTheDay />
      <HeroBanner2 />
      <NewArrivals />
      <CategoriesSection />
      <BestSellers />
    </main>
  );
};

export default HomepageInteractive;