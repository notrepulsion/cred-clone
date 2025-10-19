import Header from '@/components/Header';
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
    <>
      <Header />
      <main className="min-h-screen bg-black">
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
        
        <footer className="py-16 px-6 text-center text-gray-600 border-t border-gray-900">
          <div className="max-w-4xl mx-auto">
            <p className="text-xs mb-4">© 2024 CRED. This is a high-fidelity replica for demonstration purposes.</p>
            <div className="flex flex-wrap justify-center gap-6 text-xs">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
