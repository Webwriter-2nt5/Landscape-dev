import GalleryGrid from '@/components/GalleryGrid';

export default function GalleryPage() {
  return (
    <div className="bg-surface">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 py-20 md:py-28">
        <div className="flex items-end gap-4 mb-6">
          <div className="accent-bar"></div>
          <h1 className="text-4xl md:text-5xl font-bold text-primary font-heading tracking-heading">
            Our Work
          </h1>
        </div>
        <p className="text-secondary text-lg leading-relaxed max-w-2xl mb-12">
          Every project showcases our commitment to quality craftsmanship and transforming outdoor spaces into beautiful, functional environments.
        </p>
      </div>
      <GalleryGrid />
    </div>
  );
}
