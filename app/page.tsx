import Hero from '@/components/sections/Hero';
import Trustworthy from '@/components/sections/Trustworthy';
import Download from '@/components/sections/Download';
import TrustSection from '@/components/sections/TrustSection';
import Benefits from '@/components/sections/Benefits';
import CreditCards from '@/components/sections/CreditCards';
import Products from '@/components/sections/Products';
import Rewards from '@/components/sections/Rewards';
import Security from '@/components/sections/Security';
import SocialProof from '@/components/sections/SocialProof';
import FinalCTA from '@/components/sections/FinalCTA';
import FAQ from '@/components/sections/FAQ';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Trustworthy />
      <Download />
      <TrustSection />
      <Benefits />
      <CreditCards />
      <Products />
      <Rewards />
      <Security />
      <SocialProof />
      <FinalCTA />
      <FAQ />
      
      <footer className="py-12 px-6 text-center text-gray-500 border-t border-gray-800">
        <p className="text-sm">© 2024 CRED Clone. This is a replica for demonstration purposes.</p>
      </footer>
    </main>
  );
}
