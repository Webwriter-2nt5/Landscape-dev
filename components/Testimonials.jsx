'use client';

import { useRef, useEffect, useState } from 'react';

const useInViewFadeIn = () => {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return { ref, isInView };
};

const Testimonials = () => {
  const { ref, isInView } = useInViewFadeIn();

  const testimonials = [
    {
      id: 1,
      quote:
        'Verdant transformed our backyard from a boring slab into a beautiful outdoor living space. The attention to detail and quality of work exceeded our expectations.',
      author: 'Sarah Mitchell',
      location: 'Plano, TX',
      rating: 5,
    },
    {
      id: 2,
      quote:
        'Professional, knowledgeable, and genuinely cared about our vision. The design consultation process was thorough and they delivered exactly what we imagined.',
      author: 'James & Rebecca Chen',
      location: 'Frisco, TX',
      rating: 5,
    },
    {
      id: 3,
      quote:
        'Five months later and our landscape still looks pristine. Their maintenance recommendations have kept everything healthy and vibrant. Highly recommend!',
      author: 'David Hernandez',
      location: 'McKinney, TX',
      rating: 5,
    },
  ];

  return (
    <section
      ref={ref}
      className={`bg-surface py-20 md:py-28 transition-all duration-700 ${
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        {/* Heading */}
        <div className="flex items-end gap-4 mb-12">
          <div className="accent-bar"></div>
          <h2 className="text-4xl md:text-5xl font-bold text-primary font-heading tracking-heading">What Our Clients Say</h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="border border-[#E5E1D5] rounded-xl p-8 bg-background shadow-card hover:shadow-card-hover transition-all duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-accent"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={0}
                  >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <p className="text-secondary italic leading-relaxed mb-6">"{testimonial.quote}"</p>

              {/* Author */}
              <div>
                <p className="font-heading font-bold text-primary">{testimonial.author}</p>
                <p className="text-secondary text-sm">{testimonial.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
