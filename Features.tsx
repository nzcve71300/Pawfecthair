import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart, Hand, Sparkles, Home, Smile, Calendar } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: Heart,
    title: 'Gentle Texture',
    description: 'Designed to lift loose hair without pulling.'
  },
  {
    icon: Hand,
    title: 'Easy Fit',
    description: 'Stretchy, breathable material stays comfortable.'
  },
  {
    icon: Sparkles,
    title: 'Quick Cleanup',
    description: 'Peel and replace sheets in seconds.'
  },
  {
    icon: Home,
    title: 'Less Mess',
    description: 'Hair stays on the glove, not your furniture.'
  },
  {
    icon: Smile,
    title: 'Calmer Pets',
    description: 'Mimics the feel of a hand—no scary tools.'
  },
  {
    icon: Calendar,
    title: 'Daily Ready',
    description: 'Durable enough for regular use.'
  }
];

export default function Features() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const cards = cardsRef.current;
    
    if (!section || !heading || !cards) return;

    const cardElements = cards.querySelectorAll('.feature-card');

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
          { y: 40, opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.5,
            delay: index * 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative z-50 bg-[#F6F3EE] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 
          ref={headingRef}
          className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#2B1E1A] uppercase text-center mb-16"
        >
          Why It Works
        </h2>

        <div ref={cardsRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div 
                key={index}
                className="feature-card card p-8 hover:shadow-xl transition-shadow duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#D95A45]/10 flex items-center justify-center mb-6">
                  <Icon className="w-7 h-7 text-[#D95A45]" />
                </div>
                <h3 className="text-xl font-bold text-[#2B1E1A] mb-3">
                  {feature.title}
                </h3>
                <p className="text-[#7A6B63]">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}