'use client';

import { useRef, useEffect, useState } from 'react';

// Scroll-triggered fade-in animation hook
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

const ServicesGrid = () => {
  const { ref, isInView } = useInViewFadeIn();

  const services = [
    {
      title: 'Landscape Design',
      description: 'Custom outdoor designs tailored to your home and lifestyle.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
        </svg>
      ),
      color: 'text-primary',
    },
    {
      title: 'Installation',
      description: 'Professional planting, hardscaping, and full yard transformations.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
      color: 'text-accent',
    },
    {
      title: 'Lawn Care & Maintenance',
      description: 'Ongoing care to keep your landscape thriving year-round.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
        </svg>
      ),
      color: 'text-secondary',
    },
    {
      title: 'Outdoor Living',
      description: 'Patios, fire pits, and outdoor spaces built for gathering.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-3m2 3l-2 3m14-5l-2-3m2 3l2-3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
      color: 'text-success',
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
          <h2 className="text-4xl md:text-5xl font-bold text-primary font-heading tracking-heading">Our Services</h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="border border-[#E5E1D5] rounded-xl p-6 bg-background shadow-card hover:shadow-card-hover hover:-translate-y-1.5 transition-all duration-300"
            >
              <div className={`w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center ${service.color} mb-4`}>
                {service.icon}
              </div>
              <h3 className="text-xl font-heading font-bold text-primary mb-2">{service.title}</h3>
              <p className="text-secondary text-sm leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;
