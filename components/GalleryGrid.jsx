'use client';

import { useState } from 'react';
import Image from 'next/image';

const GalleryGrid = () => {
  const galleryItems = [
    {
      id: 1,
      category: 'Design',
      caption: 'Backyard Oasis Design',
      location: 'Plano, TX',
      beforeImg: 'https://images.unsplash.com/photo-1549887534-7f1658a5c6d6?w=400&h=400&fit=crop',
      afterImg: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=400&fit=crop',
    },
    {
      id: 2,
      category: 'Hardscaping',
      caption: 'Stone Patio Installation',
      location: 'Frisco, TX',
      beforeImg: 'https://images.unsplash.com/photo-1598924014046-b84f5c6f8d75?w=400&h=400&fit=crop',
      afterImg: 'https://images.unsplash.com/photo-1585399869829-9b83f07a6af9?w=400&h=400&fit=crop',
    },
    {
      id: 3,
      category: 'Installation',
      caption: 'Native Plant Installation',
      location: 'McKinney, TX',
      beforeImg: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad576?w=400&h=400&fit=crop',
      afterImg: 'https://images.unsplash.com/photo-1559922882-cd4628902c4a?w=400&h=400&fit=crop',
    },
    {
      id: 4,
      category: 'Hardscaping',
      caption: 'Retaining Wall & Drainage',
      location: 'Arlington, TX',
      beforeImg: 'https://images.unsplash.com/photo-1585247575167-62b3de8e2028?w=400&h=400&fit=crop',
      afterImg: 'https://images.unsplash.com/photo-1574482620811-1aa16ffe3c82?w=400&h=400&fit=crop',
    },
    {
      id: 5,
      category: 'Maintenance',
      caption: 'Year-Round Lawn Care',
      location: 'Plano, TX',
      beforeImg: 'https://images.unsplash.com/photo-1617088390221-b5b0ebf07cf5?w=400&h=400&fit=crop',
      afterImg: 'https://images.unsplash.com/photo-1594488349375-ee8ddc32c5f8?w=400&h=400&fit=crop',
    },
    {
      id: 6,
      category: 'Design',
      caption: 'Modern Minimalist Landscape',
      location: 'Frisco, TX',
      beforeImg: 'https://images.unsplash.com/photo-1564445888-d15f1226a11a?w=400&h=400&fit=crop',
      afterImg: 'https://images.unsplash.com/photo-1584412967812-3befb7a99cf0?w=400&h=400&fit=crop',
    },
    {
      id: 7,
      category: 'Installation',
      caption: 'Mulch & Soil Preparation',
      location: 'McKinney, TX',
      beforeImg: 'https://images.unsplash.com/photo-1571348198836-40be7f843e5e?w=400&h=400&fit=crop',
      afterImg: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=400&h=400&fit=crop',
    },
    {
      id: 8,
      category: 'Design',
      caption: 'Xeriscaping Project',
      location: 'Arlington, TX',
      beforeImg: 'https://images.unsplash.com/photo-1599528503722-fcd53442dfb4?w=400&h=400&fit=crop',
      afterImg: 'https://images.unsplash.com/photo-1605857497168-5a0c6e68db79?w=400&h=400&fit=crop',
    },
    {
      id: 9,
      category: 'Hardscaping',
      caption: 'Fire Pit & Seating Area',
      location: 'Plano, TX',
      beforeImg: 'https://images.unsplash.com/photo-1591868484192-0b3b1b23db5a?w=400&h=400&fit=crop',
      afterImg: 'https://images.unsplash.com/photo-1597473066539-92bf66f8e46e?w=400&h=400&fit=crop',
    },
  ];

  const categories = ['All', 'Design', 'Installation', 'Hardscaping', 'Maintenance'];
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredItems =
    activeFilter === 'All' ? galleryItems : galleryItems.filter((item) => item.category === activeFilter);

  return (
    <div className="max-w-6xl mx-auto px-6 sm:px-8 pb-20 md:pb-28">
      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-3 justify-center mb-12">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveFilter(category)}
            className={`px-6 py-2 rounded-full font-medium transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 ${
              activeFilter === category
                ? 'bg-accent text-white shadow-card hover:shadow-card-hover'
                : 'border-2 border-primary/20 text-primary hover:border-primary/40'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="rounded-xl overflow-hidden border border-[#E5E1D5] shadow-card hover:shadow-card-hover transition-all duration-300 opacity-100 scale-100"
          >
            {/* Before/After Images */}
            <div className="grid grid-cols-2 gap-0.5 bg-gray-200 p-0.5">
              <div className="relative h-48 md:h-56 overflow-hidden">
                <Image
                  src={item.beforeImg}
                  alt={`${item.caption} - Before`}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-3 left-3 bg-black/70 text-white text-xs font-bold px-2 py-1 rounded">
                  Before
                </span>
              </div>
              <div className="relative h-48 md:h-56 overflow-hidden">
                <Image
                  src={item.afterImg}
                  alt={`${item.caption} - After`}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-3 right-3 bg-accent/90 text-white text-xs font-bold px-2 py-1 rounded">
                  After
                </span>
              </div>
            </div>

            {/* Caption */}
            <div className="p-4">
              <p className="font-heading font-bold text-primary mb-1">{item.caption}</p>
              <p className="text-secondary text-sm">{item.location}</p>
              <p className="text-accent text-xs font-semibold mt-2 uppercase tracking-wide">{item.category}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GalleryGrid;
