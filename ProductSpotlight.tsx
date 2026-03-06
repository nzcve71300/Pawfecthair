import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, ArrowRight } from 'lucide-react';
import { getConfig } from '../lib/supabase';

gsap.registerPlugin(ScrollTrigger);

const features = [
  'Gentle on skin and coat',
  'Fits most hand sizes',
  'Disposable sheets peel in one motion'
];

export default function ProductSpotlight() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const bulletsRef = useRef<HTMLUListElement>(null);
  
  const config = getConfig();

  useEffect(() => {
    const section = sectionRef.current;
    const text = textRef.current;
    const image = imageRef.current;
    const bullets = bulletsRef.current;
    
    if (!section || !text || !image || !bullets) return;

    const bulletElements = bullets.querySelectorAll('li');

    const ctx = gsap.context(() => {
      // Text reveal
      gsap.fromTo(text.children,
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 65%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Image reveal
      gsap.fromTo(image,
        { x: 50, opacity: 0, scale: 0.95 },
        {
          x: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 60%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Bullets stagger
      gsap.fromTo(bulletElements,
        { y: 15, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: bullets,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToOffer = () => {
    document.getElementById('offer')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section ref={sectionRef} className="relative z-40 bg-[#F6F3EE] py-20 lg:py-32">
      {/* Background texture */}
      <div className="absolute inset-0 bg-gradient-radial from-white/60 to-transparent" />
      
      <div className="relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            {/* Left: Text Content */}
            <div ref={textRef} className="relative z-10">
              <h2 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-[#2B1E1A] uppercase leading-[0.95]">
                The Glove
              </h2>
              
              <p className="mt-6 text-xl text-[#7A6B63]">
                Soft, flexible, and built for daily use.
              </p>

              <ul ref={bulletsRef} className="mt-8 space-y-4">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#D95A45]/10 flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-[#D95A45]" />
                    </div>
                    <span className="text-[#2B1E1A] font-medium">{feature}</span>
                  </li>
                ))}
              </ul>

              <button 
                onClick={scrollToOffer}
                className="mt-8 btn-primary"
              >
                Choose Your Pack
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            {/* Right: Product Image */}
            <div ref={imageRef} className="relative">
              <div className="card overflow-hidden">
                <img 
                  src={config.images.productElectrostatic} 
                  alt="PetGlove Pro Electrostatic Hair Removal"
                  className="w-full h-[400px] lg:h-[500px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}