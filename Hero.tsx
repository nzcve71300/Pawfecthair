import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star, TrendingUp, Shield, Truck } from 'lucide-react';
import { useCountdown, useStockCounter, useVisitorCounter } from '../hooks/useCountdown';
import { calculateDeliveryDate, formatPrice, BUNDLES } from '../lib/supabase';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  
  const countdown = useCountdown(4);
  const stock = useStockCounter(47);
  const visitors = useVisitorCounter();
  const deliveryDate = calculateDeliveryDate();

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const image = imageRef.current;
    
    if (!section || !content || !image) return;

    const ctx = gsap.context(() => {
      // Initial load animation
      gsap.fromTo(image, 
        { opacity: 0, scale: 0.95, y: 30 },
        { opacity: 1, scale: 1, y: 0, duration: 0.8, ease: 'power2.out' }
      );
      
      gsap.fromTo(content.children,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power2.out', delay: 0.2 }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section ref={sectionRef} className="relative min-h-screen z-10 bg-white">
      {/* Social Proof Bar */}
      <div className="bg-white border-b border-[#E5E0D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-sm">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-[#D95A45]" />
              <span className="font-semibold">10,000+ love this item on TikTok</span>
            </div>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#F5A623] text-[#F5A623]" />
              ))}
              <span className="ml-1 font-medium">Rated 4.8 on Trustpilot</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animated-dot" />
              <span className="text-[#7A6B63]">{visitors.toLocaleString()} viewing now</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left: Text Content */}
          <div ref={contentRef} className="order-2 lg:order-1">
            {/* Urgency Banner */}
            <div className="mb-6 inline-flex items-center gap-3 bg-[#2B1E1A] text-white px-4 py-2 rounded-full">
              <span className="text-sm font-medium">Flash Sale Ends In:</span>
              <div className="flex items-center gap-1">
                <span className="countdown-box text-base py-1 px-2 min-w-[36px]">{String(countdown.hours).padStart(2, '0')}</span>
                <span>:</span>
                <span className="countdown-box text-base py-1 px-2 min-w-[36px]">{String(countdown.minutes).padStart(2, '0')}</span>
                <span>:</span>
                <span className="countdown-box text-base py-1 px-2 min-w-[36px]">{String(countdown.seconds).padStart(2, '0')}</span>
              </div>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#2B1E1A] uppercase tracking-tight leading-[0.95]">
              Groom. Collect. Dispose.
            </h1>

            {/* Subheadline */}
            <p className="mt-6 text-lg text-[#7A6B63] max-w-lg">
              The gentle grooming glove that turns shedding into a quick, calm routine. 
              Perfect for cats and dogs.
            </p>

            {/* Shipping Info */}
            <div className="mt-4 shipping-indicator inline-flex">
              <div className="shipping-dot" />
              <span>Order now and get it by <strong>{deliveryDate}</strong></span>
            </div>

            {/* Stock Alert */}
            <div className="mt-4 max-w-sm">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-[#D95A45] font-semibold">Only {stock} left in stock!</span>
                <span className="text-[#7A6B63]">{Math.round((stock / 50) * 100)}% claimed</span>
              </div>
              <div className="stock-bar">
                <div className="stock-bar-fill" style={{ width: `${(stock / 50) * 100}%` }} />
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button 
                onClick={() => scrollToSection('offer')}
                className="btn-primary text-base px-6 py-3"
              >
                <Truck className="w-5 h-5" />
                Buy Now — Ships Today
              </button>
              <button 
                onClick={() => scrollToSection('steps')}
                className="btn-secondary text-base px-6 py-3"
              >
                See How It Works
              </button>
            </div>

            {/* Trust Badges */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="trust-badge">
                <Shield className="w-4 h-4 text-green-600" />
                <span>30-Day Guarantee</span>
              </div>
              <div className="trust-badge">
                <Truck className="w-4 h-4 text-[#D95A45]" />
                <span>Free Shipping Over R450</span>
              </div>
            </div>
          </div>

          {/* Right: Product Image Card */}
          <div ref={imageRef} className="order-1 lg:order-2">
            <div className="card overflow-hidden shadow-2xl">
              <img 
                src="/images/product-3pack.jpg" 
                alt="PetGlove Pro - 3 Pack Pet Hair Removal Gloves"
                className="w-full h-auto object-cover"
              />
            </div>
            
            {/* Price Preview */}
            <div className="mt-6 flex items-center justify-center gap-4 bg-[#F9F7F4] rounded-2xl px-6 py-4">
              <div>
                <p className="text-sm text-[#7A6B63]">Starting from</p>
                <div className="flex items-center gap-3">
                  <span className="price-current text-2xl">{formatPrice(BUNDLES.starter.price)}</span>
                  <span className="price-original text-lg">{formatPrice(BUNDLES.starter.originalPrice)}</span>
                </div>
              </div>
              <div className="h-10 w-px bg-[#E5E0D8]" />
              <div className="text-sm text-[#7A6B63]">
                <p className="font-semibold text-[#2B1E1A]">Save 25%</p>
                <p>Limited time</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}