import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getConfig } from '../lib/supabase';

gsap.registerPlugin(ScrollTrigger);

export default function Steps() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  
  const config = getConfig();

  const steps = [
    {
      number: 'Step 1',
      title: 'GROOM',
      description: 'Slip it on and pet like usual.',
      image: config.images.productCoverage
    },
    {
      number: 'Step 2',
      title: 'COLLECT',
      description: 'Hair sticks to the textured surface.',
      image: config.images.productDualBristles
    },
    {
      number: 'Step 3',
      title: 'DISPOSE',
      description: 'Peel off the sheet and toss.',
      image: config.images.productBeforeAfter
    }
  ];

  useEffect(() => {
    const section = sectionRef.current;
    const cards = cardsRef.current;
    
    if (!section || !cards) return;

    const cardElements = cards.querySelectorAll('.step-card');
    const labelElements = cards.querySelectorAll('.step-label');

    const ctx = gsap.context(() => {
      // Cards staggered reveal
      cardElements.forEach((card, i) => {
        gsap.fromTo(card,
          { y: 60, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            delay: i * 0.15,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: cards,
              start: 'top 75%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      });

      // Labels reveal
      gsap.fromTo(labelElements,
        { opacity: 0, rotate: -8 },
        {
          opacity: 1,
          rotate: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: cards,
            start: 'top 70%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section id="steps" ref={sectionRef} className="relative z-30 bg-[#2B1E1A] py-20 lg:py-32">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl sm:text-5xl font-extrabold text-white uppercase text-center mb-12">
          How It Works
        </h2>
        
        <div ref={cardsRef} className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {steps.map((step, index) => (
            <div key={index} className="step-card relative">
              {/* Handwritten Label */}
              <span className="step-label font-accent text-2xl text-white/90 absolute -top-4 left-6 z-20">
                {step.number}
              </span>
              
              <div className="card h-[400px] lg:h-[450px] overflow-hidden relative group">
                <img 
                  src={step.image} 
                  alt={step.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-2xl lg:text-3xl font-extrabold text-white uppercase">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-white/80 text-sm lg:text-base">
                    {step.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}