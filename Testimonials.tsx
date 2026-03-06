import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    name: 'Alex',
    location: 'Cape Town',
    rating: 5,
    text: 'My cat actually enjoys this. She used to run away from brushes, but now she comes running when she sees the glove!',
    image: '/images/review1.jpg',
    pet: 'Cat parent'
  },
  {
    name: 'Sam',
    location: 'Johannesburg',
    rating: 5,
    text: 'Finally, a groomer that does not stress my dog. He sits still and enjoys the petting while I get rid of all that loose fur.',
    image: '/images/review2.jpg',
    pet: 'Golden owner'
  },
  {
    name: 'Jordan',
    location: 'Durban',
    rating: 5,
    text: 'Cleanup is shockingly easy. Just peel off the sheet and throw it away. No more fur all over my hands!',
    image: '/images/review3.jpg',
    pet: 'Multi-pet home'
  },
  {
    name: 'Morgan',
    location: 'Pretoria',
    rating: 5,
    text: 'I have tried so many grooming tools, but this is the only one that actually works for both my cats and dogs.',
    image: '/images/review4.jpg',
    pet: 'Dog & cat parent'
  }
];

const collageImages = [
  '/images/review1.jpg',
  '/images/review2.jpg',
  '/images/review3.jpg',
  '/images/review4.jpg'
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const collageRef = useRef<HTMLDivElement>(null);
  
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const carousel = carouselRef.current;
    const collage = collageRef.current;
    
    if (!section || !heading || !carousel || !collage) return;

    const ctx = gsap.context(() => {
      // Heading animation
      gsap.fromTo(heading,
        { y: 20, opacity: 0 },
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

      // Carousel animation
      gsap.fromTo(carousel,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: carousel,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Collage images
      const collageImages = collage.querySelectorAll('.collage-image');
      collageImages.forEach((img, index) => {
        gsap.fromTo(img,
          { scale: 0.96, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.5,
            delay: index * 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: img,
              start: 'top 85%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Auto-advance carousel
  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="reviews" ref={sectionRef} className="relative z-50 bg-[#F6F3EE] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 
          ref={headingRef}
          className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#2B1E1A] uppercase mb-16"
        >
          Loved by pets <span className="text-[#7A6B63] lowercase">(and people)</span>.
        </h2>

        {/* Testimonial Carousel */}
        <div ref={carouselRef} className="relative">
          <div className="card p-8 lg:p-12">
            <div className="flex flex-col lg:flex-row gap-8 items-center">
              {/* Image */}
              <div className="w-full lg:w-1/3">
                <div className="aspect-square rounded-2xl overflow-hidden">
                  <img 
                    src={testimonials[currentIndex].image}
                    alt={testimonials[currentIndex].name}
                    className="w-full h-full object-cover transition-transform duration-500"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="w-full lg:w-2/3">
                <Quote className="w-10 h-10 text-[#D95A45]/30 mb-4" />
                
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#F5A623] text-[#F5A623]" />
                  ))}
                </div>

                <p className="text-xl lg:text-2xl text-[#2B1E1A] font-medium mb-6">
                  "{testimonials[currentIndex].text}"
                </p>

                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[#D95A45]/10 flex items-center justify-center">
                    <span className="font-bold text-[#D95A45]">
                      {testimonials[currentIndex].name[0]}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-[#2B1E1A]">
                      {testimonials[currentIndex].name}
                    </p>
                    <p className="text-sm text-[#7A6B63]">
                      {testimonials[currentIndex].pet} — {testimonials[currentIndex].location}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <button 
              onClick={prevSlide}
              className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-[#F6F3EE] transition-colors"
            >
              <ChevronLeft className="w-6 h-6 text-[#2B1E1A]" />
            </button>
            
            <div className="flex items-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentIndex 
                      ? 'bg-[#D95A45] w-8' 
                      : 'bg-[#E5E0D8] hover:bg-[#D1C9C0]'
                  }`}
                />
              ))}
            </div>
            
            <button 
              onClick={nextSlide}
              className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-[#F6F3EE] transition-colors"
            >
              <ChevronRight className="w-6 h-6 text-[#2B1E1A]" />
            </button>
          </div>
        </div>

        {/* Image Collage */}
        <div ref={collageRef} className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {collageImages.map((image, index) => (
            <div 
              key={index}
              className="collage-image aspect-square rounded-2xl overflow-hidden"
            >
              <img 
                src={image}
                alt={`Happy pet owner ${index + 1}`}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}