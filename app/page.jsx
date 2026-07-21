import Hero from '@/components/Hero';
import TrustBadges from '@/components/TrustBadges';
import ServicesGrid from '@/components/ServicesGrid';
import RecentWork from '@/components/RecentWork';
import Testimonials from '@/components/Testimonials';
import CtaBanner from '@/components/CtaBanner';

export default function Home() {
  return (
    <div>
      <Hero />
      <TrustBadges />
      <ServicesGrid />
      <RecentWork />
      <Testimonials />
      <CtaBanner />
    </div>
  );
}
