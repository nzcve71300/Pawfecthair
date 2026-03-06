import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Hero from '../sections/Hero';
import Problem from '../sections/Problem';
import Steps from '../sections/Steps';
import ProductSpotlight from '../sections/ProductSpotlight';
import Features from '../sections/Features';
import Testimonials from '../sections/Testimonials';
import Offer from '../sections/Offer';
import FAQ from '../sections/FAQ';
import Footer from '../sections/Footer';
import ChatWidget from '../components/ChatWidget';

gsap.registerPlugin(ScrollTrigger);

export default function LandingPage() {
  useEffect(() => {
    // Refresh ScrollTrigger on load
    ScrollTrigger.refresh();
    
    return () => {
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, []);

  return (
    <main className="relative overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-[100] bg-white/80 backdrop-blur-md border-b border-[#E5E0D8]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <a href="/" className="font-bold text-xl text-[#2B1E1A]">
              PetGlove Pro
            </a>

            {/* Nav Links - Desktop */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#steps" className="text-sm text-[#7A6B63] hover:text-[#2B1E1A] transition-colors">
                How It Works
              </a>
              <a href="#reviews" className="text-sm text-[#7A6B63] hover:text-[#2B1E1A] transition-colors">
                Reviews
              </a>
              <a href="#offer" className="text-sm text-[#7A6B63] hover:text-[#2B1E1A] transition-colors">
                Offer
              </a>
              <a href="#faq" className="text-sm text-[#7A6B63] hover:text-[#2B1E1A] transition-colors">
                FAQ
              </a>
              <a href="#contact" className="text-sm text-[#7A6B63] hover:text-[#2B1E1A] transition-colors">
                Contact
              </a>
            </div>

            {/* CTA */}
            <a 
              href="#offer"
              className="btn-primary py-2 px-4 text-sm"
            >
              Get Yours
            </a>
          </div>
        </div>
      </nav>

      {/* Sections - Flowing layout for smooth scroll */}
      <div className="relative">
        <Hero />
        <Problem />
        <Steps />
        <ProductSpotlight />
        <Features />
        <Testimonials />
        <Offer />
        <FAQ />
        <Footer />
      </div>

      {/* Chat Widget */}
      <ChatWidget />
    </main>
  );
}