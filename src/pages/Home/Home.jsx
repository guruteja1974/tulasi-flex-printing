import HeroSection from '../../sections/home/HeroSection.jsx';
import AdvantagesSection from '../../sections/home/AdvantagesSection.jsx';
import ServicesSection from '../../sections/home/ServicesSection.jsx';
import PortfolioSection from '../../sections/home/PortfolioSection.jsx';
import QuoteSection from '../../sections/home/QuoteSection.jsx';

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <PortfolioSection />
      <AdvantagesSection />
      <QuoteSection />
    </>
  );
}
