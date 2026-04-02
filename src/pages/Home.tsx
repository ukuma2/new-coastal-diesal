import React from 'react';
import Hero from '../components/sections/Hero';
import PartnersBanner from '../components/sections/PartnersBanner';
import ServicesSection from '../components/sections/ServicesSection';
import AboutSection from '../components/sections/AboutSection';
import MarineStandard from '../components/sections/MarineStandard';
import VolvoPentaHighlight from '../components/sections/VolvoPentaHighlight';
import MobileFleet from '../components/sections/MobileFleet';
import OurTeam from '../components/sections/OurTeam';
import Workshop from '../components/sections/Workshop';
import Parts from '../components/sections/Parts';
import RecentProjects from '../components/sections/RecentProjects';
import FAQ from '../components/sections/FAQ';
import Socials from '../components/sections/Socials';
import TrustCTA from '../components/sections/TrustCTA';
import ContactSection from '../components/sections/ContactSection';

interface HomeProps {
  onOpenQuote: () => void;
}

const Home: React.FC<HomeProps> = ({ onOpenQuote }) => {
  return (
    <>
      <Hero onOpenQuote={onOpenQuote} />
      <PartnersBanner />
      <ServicesSection />
      <AboutSection />
      <MarineStandard />
      <VolvoPentaHighlight />
      <MobileFleet />
      <OurTeam />
      <Workshop />
      <Parts />
      <RecentProjects />
      <FAQ />
      <Socials />
      <TrustCTA onOpenQuote={onOpenQuote} />
      <ContactSection />
    </>
  );
};

export default Home;
