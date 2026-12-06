import AdvantagesSection from '../../sections/home/AdvantagesSection.jsx';
import HeroSection from '../../sections/home/HeroSection.jsx';
import PortfolioSection from '../../sections/home/PortfolioSection.jsx';
import QuoteSection from '../../sections/home/QuoteSection.jsx';
import ServicesSection from '../../sections/home/ServicesSection.jsx';

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <AdvantagesSection />
      <PortfolioSection />
      <QuoteSection />
    </>
  );
}
