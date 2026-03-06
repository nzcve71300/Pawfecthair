import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  {
    question: 'Will it fit my hand?',
    answer: 'Yes—stretchy fabric fits most adult hands. The glove is designed with a universal fit that accommodates hand sizes from small to large.'
  },
  {
    question: 'How often should I replace the sheet?',
    answer: 'Replace when it is full; typically once per grooming session. For heavy shedders, you might need to replace it mid-session.'
  },
  {
    question: 'Is it safe for cats?',
    answer: 'Yes. The texture is gentle and mimics petting. Most cats actually enjoy the sensation and will come running when they see the glove.'
  },
  {
    question: 'Can I use it on wet fur?',
    answer: 'Best for dry grooming. For wet fur, use a regular brush. The glove works most effectively on dry coats.'
  },
  {
    question: 'How long does shipping take?',
    answer: 'Most orders arrive within 3–5 business days. We ship from Johannesburg to all provinces across South Africa.'
  },
  {
    question: 'What is your guarantee?',
    answer: '30-day satisfaction. If it is not a fit, we will make it right with a full refund or exchange—no questions asked.'
  }
];

export default function FAQ() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const accordionRef = useRef<HTMLDivElement>(null);
  
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const accordion = accordionRef.current;
    
    if (!section || !heading || !accordion) return;

    const itemElements = accordion.querySelectorAll('.faq-item');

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

      // FAQ items animation
      itemElements.forEach((item, index) => {
        gsap.fromTo(item,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            delay: index * 0.06,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 85%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" ref={sectionRef} className="relative z-50 bg-[#F6F3EE] py-20 lg:py-28">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 
          ref={headingRef}
          className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#2B1E1A] uppercase text-center mb-12"
        >
          Questions? Answered.
        </h2>

        <div ref={accordionRef} className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="faq-item card overflow-hidden"
            >
              <button
                onClick={() => toggleItem(index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-[#F9F7F4] transition-colors"
              >
                <span className="font-semibold text-[#2B1E1A] pr-4">{faq.question}</span>
                <ChevronDown 
                  className={`w-5 h-5 text-[#7A6B63] flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`} 
                />
              </button>
              
              <div 
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-48' : 'max-h-0'
                }`}
              >
                <div className="px-6 pb-6">
                  <p className="text-[#7A6B63]">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}