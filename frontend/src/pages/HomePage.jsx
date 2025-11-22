import { useState } from 'react';
import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import AboutZoogeography from '@/components/AboutZoogeography';
import RegionalExplorer from '@/components/RegionalExplorer';
import InteractiveMap from '@/components/InteractiveMap';
import AnimalGallery from '@/components/AnimalGallery';
import QuizSection from '@/components/QuizSection';
import Footer from '@/components/Footer';

export default function HomePage() {
  const [selectedRegion, setSelectedRegion] = useState(null);

  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <AboutZoogeography />
      <InteractiveMap onRegionSelect={setSelectedRegion} />
      <RegionalExplorer selectedRegion={selectedRegion} />
      <AnimalGallery />
      <QuizSection />
      <Footer />
    </div>
  );
}
