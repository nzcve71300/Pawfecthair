import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Truck, Shield, Star, ArrowRight } from 'lucide-react';
import { useCountdown, useStockCounter } from '../hooks/useCountdown';
import { getConfig, formatPrice, calculateShipping, calculateDeliveryDate } from '../lib/supabase';
import { useNavigate } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

export default function Offer() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  
  const config = getConfig();
  const [selectedBundle, setSelectedBundle] = useState<'starter' | 'duo' | 'family'>('duo');
  const countdown = useCountdown(4);
  const stock = useStockCounter(23);
  const deliveryDate = calculateDeliveryDate();
  const navigate = useNavigate();

  useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const cards = cardsRef.current;
    
    if (!section || !heading || !cards) return;

    const cardElements = cards.querySelectorAll('.bundle-card');
    const badgeElements = cards.querySelectorAll('.bundle-badge');

    const ctx = gsap.context(() => {
      // Heading animation
      gsap.fromTo(heading,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: heading,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Cards animation
      cardElements.forEach((card, index) => {
        gsap.fromTo(card,
          { y: 50, opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.5,
            delay: index * 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      });

      // Badges pop animation
      badgeElements.forEach((badge) => {
        gsap.fromTo(badge,
          { scale: 0.8, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.4,
            ease: 'back.out(1.6)',
            scrollTrigger: {
              trigger: badge,
              start: 'top 85%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const handleCheckout = () => {
    navigate('/checkout', { state: { bundle: selectedBundle } });
  };

  const bundleList = Object.values(config.bundles);
  const selectedBundleData = config.bundles[selectedBundle];
  const shipping = calculateShipping(selectedBundleData.price);

  return (
    <section id="offer" ref={sectionRef} className="relative z-50 bg-[#F6F3EE] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Urgency Banner */}
        <div className="mb-8 flex flex-wrap items-center justify-center gap-4">
          <div className="inline-flex items-center gap-3 bg-[#D95A45] text-white px-5 py-3 rounded-full">
            <span className="text-sm font-medium">Flash Sale Ends In:</span>
            <div className="flex items-center gap-2">
              <span className="countdown-box text-lg py-1 px-3 min-w-[44px] bg-white/20">{String(countdown.hours).padStart(2, '0')}</span>
              <span className="text-xl">:</span>
              <span className="countdown-box text-lg py-1 px-3 min-w-[44px] bg-white/20">{String(countdown.minutes).padStart(2, '0')}</span>
              <span className="text-xl">:</span>
              <span className="countdown-box text-lg py-1 px-3 min-w-[44px] bg-white/20">{String(countdown.seconds).padStart(2, '0')}</span>
            </div>
          </div>
          
          <div className="shipping-indicator">
            <div className="shipping-dot" />
            <span>Get it by <strong>{deliveryDate}</strong></span>
          </div>
        </div>

        <h2 
          ref={headingRef}
          className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#2B1E1A] uppercase text-center mb-4"
        >
          Choose Your Pack
        </h2>
        
        <p className="text-center text-[#7A6B63] mb-12 max-w-2xl mx-auto">
          Free shipping on orders over {formatPrice(config.shipping.freeThreshold)}. All packs include our 30-day satisfaction guarantee.
        </p>

        {/* Stock Alert */}
        <div className="max-w-md mx-auto mb-12">
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-[#D95A45] font-semibold">Only {stock} packs left at this price!</span>
            <span className="text-[#7A6B63]">{Math.round((stock / 50) * 100)}% claimed</span>
          </div>
          <div className="stock-bar">
            <div className="stock-bar-fill" style={{ width: `${(stock / 50) * 100}%` }} />
          </div>
        </div>

        {/* Bundle Cards */}
        <div ref={cardsRef} className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {bundleList.map((bundle) => (
            <div
              key={bundle.id}
              onClick={() => setSelectedBundle(bundle.id as 'starter' | 'duo' | 'family')}
              className={`bundle-card ${selectedBundle === bundle.id ? 'selected' : ''} ${bundle.id === 'duo' ? 'popular' : ''}`}
            >
              {bundle.id === 'family' && (
                <span className="bundle-badge absolute -top-3 left-1/2 -translate-x-1/2 bg-[#2B1E1A] text-white px-4 py-1 rounded-full text-xs font-semibold">
                  Best Value
                </span>
              )}
              
              <div className="text-center mb-6">
                <h3 className="text-xl font-bold text-[#2B1E1A] mb-2">{bundle.name}</h3>
                <p className="text-sm text-[#7A6B63]">{bundle.description}</p>
              </div>

              <div className="text-center mb-6">
                <div className="flex items-center justify-center gap-3">
                  <span className="price-current text-3xl">{formatPrice(bundle.price)}</span>
                  <span className="price-original">{formatPrice(bundle.originalPrice)}</span>
                </div>
                <p className="text-sm text-green-600 font-medium mt-1">
                  Save {formatPrice(bundle.originalPrice - bundle.price)}
                </p>
              </div>

              <ul className="space-y-3 mb-6">
                <li className="flex items-center gap-2 text-sm">
                  <Check className="w-4 h-4 text-green-600 flex-shrink-0" />
                  <span>{bundle.gloves} grooming glove{bundle.gloves > 1 ? 's' : ''}</span>
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <Check className="w-4 h-4 text-green-600 flex-shrink-0" />
                  <span>{bundle.sheets} disposable sheets</span>
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <Check className="w-4 h-4 text-green-600 flex-shrink-0" />
                  <span>Free instruction guide</span>
                </li>
              </ul>

              <div className="flex items-center justify-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#F5A623] text-[#F5A623]" />
                ))}
                <span className="text-xs text-[#7A6B63] ml-1">({config.socialProof.reviewCount})</span>
              </div>

              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedBundle(bundle.id as 'starter' | 'duo' | 'family');
                  handleCheckout();
                }}
                className={`w-full py-3 rounded-xl font-semibold transition-all ${
                  selectedBundle === bundle.id
                    ? 'bg-[#D95A45] text-white hover:bg-[#C44A35]'
                    : 'bg-[#E5E0D8] text-[#2B1E1A] hover:bg-[#D1C9C0]'
                }`}
              >
                {selectedBundle === bundle.id ? 'Selected' : `Choose ${bundle.name.split(' ')[0]}`}
              </button>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="card max-w-md mx-auto p-6">
          <h4 className="font-bold text-[#2B1E1A] mb-4">Order Summary</h4>
          
          <div className="space-y-3 mb-4 pb-4 border-b border-[#E5E0D8]">
            <div className="flex items-center justify-between">
              <span className="text-[#7A6B63]">{selectedBundleData.name}</span>
              <span className="font-medium">{formatPrice(selectedBundleData.price)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#7A6B63]">Shipping</span>
              <span className={shipping === 0 ? 'text-green-600 font-medium' : 'font-medium'}>
                {shipping === 0 ? 'FREE' : formatPrice(shipping)}
              </span>
            </div>
          </div>
          
          <div className="flex items-center justify-between mb-6">
            <span className="font-bold text-[#2B1E1A]">Total</span>
            <span className="price-current text-2xl">{formatPrice(selectedBundleData.price + shipping)}</span>
          </div>

          <button 
            onClick={handleCheckout}
            className="btn-primary w-full text-lg"
          >
            Buy Now — Ships Today
            <ArrowRight className="w-5 h-5" />
          </button>

          {/* Trust Badges */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <div className="trust-badge">
              <Shield className="w-4 h-4 text-green-600" />
              <span>30-Day Guarantee</span>
            </div>
            <div className="trust-badge">
              <Truck className="w-4 h-4 text-[#D95A45]" />
              <span>Free Shipping Over {formatPrice(config.shipping.freeThreshold)}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}