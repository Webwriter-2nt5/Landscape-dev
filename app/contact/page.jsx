import ContactForm from '@/components/ContactForm';
import TrustBadges from '@/components/TrustBadges';

// SVG Components for contact info
const PhoneIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);

const ClockIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const MapPinIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const MapIconPlaceholder = () => (
  <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

export default function ContactPage() {
  return (
    <div className="bg-surface">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 py-20 md:py-28">
        <div className="flex items-end gap-4 mb-6">
          <div className="accent-bar"></div>
          <h1 className="text-4xl md:text-5xl font-bold text-primary font-heading tracking-heading">
            Get Your Free Consultation
          </h1>
        </div>
        <p className="text-secondary text-lg leading-relaxed max-w-2xl mb-16">
          Schedule a no-obligation design consultation with our team. We'll discuss your vision and create a personalized landscape plan.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Left: Contact Form */}
          <div>
            <ContactForm />
          </div>

          {/* Right: Contact Info */}
          <div className="space-y-8">
            {/* Phone */}
            <div className="border border-[#E5E1D5] rounded-xl p-8 bg-background shadow-card">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 pt-1 text-accent">
                  <PhoneIcon />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-primary mb-2">Call Us</h3>
                  <a
                    href="tel:+15552345678"
                    className="text-2xl font-bold text-accent hover:text-accent/80 transition-colors"
                  >
                    (555) 234-5678
                  </a>
                  <p className="text-secondary text-sm mt-1">Available during business hours</p>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="border border-[#E5E1D5] rounded-xl p-8 bg-background shadow-card">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 pt-1 text-accent">
                  <ClockIcon />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-primary mb-3">Business Hours</h3>
                  <div className="space-y-1 text-secondary">
                    <p>Monday – Saturday: 7:00 AM – 6:00 PM</p>
                    <p>Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Service Area */}
            <div className="border border-[#E5E1D5] rounded-xl p-8 bg-background shadow-card">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 pt-1 text-accent">
                  <MapPinIcon />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-primary mb-2">Service Area</h3>
                  <p className="text-secondary">
                    Greater Dallas-Fort Worth including Plano, Frisco, McKinney, Arlington, and surrounding areas.
                  </p>
                </div>
              </div>
            </div>

            {/* Trust Badges */}
            <div>
              <h3 className="font-heading font-bold text-primary mb-6">Why Choose Us</h3>
              <div className="space-y-4">
                <TrustBadgesVertical />
              </div>
            </div>

            {/* Service Area Map Placeholder */}
            <div className="border border-[#E5E1D5] rounded-xl bg-gray-100 h-64 flex flex-col items-center justify-center shadow-card">
              <div className="text-gray-400 mb-3">
                <MapIconPlaceholder />
              </div>
              <p className="text-gray-500 font-medium">Service Area Map</p>
              <p className="text-gray-400 text-sm mt-1">Greater DFW Region</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Vertical trust badges component for contact page
function TrustBadgesVertical() {
  const badges = [
    {
      title: 'Licensed & Insured',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      title: 'Certified Landscape Designers',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    },
    {
      title: '5-Star Rated',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" strokeWidth={0}>
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ),
    },
    {
      title: 'Locally Owned & Operated',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-3m2 3l-2 3m14-5l-2-3m2 3l2-3m-8 3h6m-6 3h6m.013-6H7" />
        </svg>
      ),
    },
  ];

  return badges.map((badge, idx) => (
    <div key={idx} className="flex items-start gap-3">
      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-success/10 flex items-center justify-center text-success mt-1">
        {badge.icon}
      </div>
      <div>
        <p className="font-heading font-bold text-primary text-sm">{badge.title}</p>
      </div>
    </div>
  ));
}
