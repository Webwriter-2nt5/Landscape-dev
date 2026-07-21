'use client';

import { useRef, useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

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

const RecentWork = () => {
  const { ref, isInView } = useInViewFadeIn();

  const projects = [
    {
      id: 1,
      caption: 'Backyard Transformation',
      location: 'Plano, TX',
      beforeImg: 'https://images.unsplash.com/photo-1549887534-7f1658a5c6d6?w=400&h=400&fit=crop',
      afterImg: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=400&fit=crop',
    },
    {
      id: 2,
      caption: 'Patio & Hardscape Installation',
      location: 'Frisco, TX',
      beforeImg: 'https://images.unsplash.com/photo-1598924014046-b84f5c6f8d75?w=400&h=400&fit=crop',
      afterImg: 'https://images.unsplash.com/photo-1585399869829-9b83f07a6af9?w=400&h=400&fit=crop',
    },
    {
      id: 3,
      caption: 'Native Garden Planting',
      location: 'McKinney, TX',
      beforeImg: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad576?w=400&h=400&fit=crop',
      afterImg: 'https://images.unsplash.com/photo-1559922882-cd4628902c4a?w=400&h=400&fit=crop',
    },
  ];

  return (
    <section
      ref={ref}
      className={`bg-background py-20 md:py-28 transition-all duration-700 ${
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        {/* Heading */}
        <div className="flex items-end gap-4 mb-12">
          <div className="accent-bar"></div>
          <h2 className="text-4xl md:text-5xl font-bold text-primary font-heading tracking-heading">See the Difference</h2>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {projects.map((project) => (
            <div key={project.id} className="rounded-xl overflow-hidden border border-[#E5E1D5] shadow-card hover:shadow-card-hover transition-all duration-300">
              {/* Before/After Images */}
              <div className="grid grid-cols-2 gap-0.5 bg-gray-200 p-0.5">
                <div className="relative h-48 md:h-56 overflow-hidden">
                  <Image
                    src={project.beforeImg}
                    alt={`${project.caption} - Before`}
                    fill
                    className="object-cover"
                  />
                  <span className="absolute top-3 left-3 bg-black/70 text-white text-xs font-bold px-2 py-1 rounded">
                    Before
                  </span>
                </div>
                <div className="relative h-48 md:h-56 overflow-hidden">
                  <Image
                    src={project.afterImg}
                    alt={`${project.caption} - After`}
                    fill
                    className="object-cover"
                  />
                  <span className="absolute top-3 right-3 bg-accent/90 text-white text-xs font-bold px-2 py-1 rounded">
                    After
                  </span>
                </div>
              </div>
              {/* Caption */}
              <div className="p-4">
                <p className="font-heading font-bold text-primary mb-1">{project.caption}</p>
                <p className="text-secondary text-sm">{project.location}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="flex justify-center">
          <Link
            href="/gallery"
            className="px-8 py-3 border-2 border-primary bg-transparent text-primary rounded-lg font-medium hover:bg-primary hover:text-white hover:scale-[1.03] transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
          >
            View Full Gallery
          </Link>
        </div>
      </div>
    </section>
  );
};

export default RecentWork;
