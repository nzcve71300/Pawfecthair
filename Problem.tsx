import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getConfig } from '../lib/supabase';

gsap.registerPlugin(ScrollTrigger);

export default function Problem() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLParagraphElement>(null);
  
  const config = getConfig();

  useEffect(() => {
    const section = sectionRef.current;
    const headline = headlineRef.current;
    const image = imageRef.current;
    const caption = captionRef.current;
    
    if (!section || !headline || !image || !caption) return;

    const ctx = gsap.context(() => {
      // Headline reveal on scroll
      gsap.fromTo(headline.children,
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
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

      // Caption reveal
      gsap.fromTo(caption,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: caption,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative z-20 bg-[#F6F3EE] py-20 lg:py-32">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-radial from-white/50 to-transparent" />
      
      <div className="relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            {/* Left: Headline */}
            <div ref={headlineRef} className="relative z-10">
              <h2 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-[#2B1E1A] uppercase leading-[0.95]">
                <span className="block">Pet Hair</span>
                <span className="block">Gets</span>
                <span className="block text-[#D95A45]">Everywhere.</span>
              </h2>
            </div>

            {/* Right: Image Card */}
            <div ref={imageRef} className="relative">
              <div className="card overflow-hidden">
                <img 
                  src={config.images.productUses} 
                  alt="Pet hair on various surfaces"
                  className="w-full h-[400px] lg:h-[500px] object-cover"
                />
              </div>
              
              {/* Caption */}
              <p 
                ref={captionRef}
                className="mt-6 text-lg text-[#7A6B63] max-w-md"
              >
                Sofas, clothes, bedding, car seats—shedding never takes a day off.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}