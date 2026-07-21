import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-heading font-bold text-xl mb-2">Verdant Landscapes</h3>
            <p className="text-white/80 text-sm mb-4">Beautiful outdoor spaces, built to last.</p>
            <p className="text-white/60 text-sm">Serving the greater Dallas-Fort Worth area with premium landscape design, installation, and maintenance.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { href: '/', label: 'Home' },
                { href: '/gallery', label: 'Gallery' },
                { href: '/contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/80 hover:text-accent transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-bold mb-4 text-white">Services</h4>
            <ul className="space-y-2 text-sm">
              <li className="text-white/80 hover:text-accent transition-colors cursor-pointer">Landscape Design</li>
              <li className="text-white/80 hover:text-accent transition-colors cursor-pointer">Installation</li>
              <li className="text-white/80 hover:text-accent transition-colors cursor-pointer">Maintenance</li>
              <li className="text-white/80 hover:text-accent transition-colors cursor-pointer">Outdoor Living</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold mb-4 text-white">Contact</h4>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-white/60 mb-1">Phone</p>
                <a href="tel:+15552345678" className="text-accent hover:text-accent/80 transition-colors font-medium">
                  (555) 234-5678
                </a>
              </div>
              <div>
                <p className="text-white/60 mb-1">Email</p>
                <a href="mailto:info@verdantlandscapes.com" className="text-accent hover:text-accent/80 transition-colors font-medium">
                  info@verdantlandscapes.com
                </a>
              </div>
              <div>
                <p className="text-white/60 mb-2">License</p>
                <p className="text-white/80">TX Landscape Architects License #2024-001</p>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/20 pt-8 mb-6">
          <div className="flex items-center justify-between flex-col sm:flex-row gap-4">
            <p className="text-white/60 text-sm">© 2024 Verdant Landscapes. All rights reserved.</p>
            <div className="flex gap-4">
              {[
                {
                  name: 'Facebook',
                  icon: (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" strokeWidth={0}>
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  ),
                },
                {
                  name: 'Instagram',
                  icon: (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" strokeWidth={0}>
                      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0m5.894 8.221c.001.065.002.131.002.198 0 2.047-.615 4.055-1.777 5.74-1.162 1.686-2.809 2.986-4.622 3.666-1.815.681-3.787.847-5.651.486-1.865-.36-3.559-1.25-4.85-2.551-1.29-1.301-2.18-2.986-2.539-4.85-.36-1.865-.194-3.836.487-5.651.681-1.813 1.98-3.46 3.667-4.622 1.686-1.162 3.693-1.776 5.74-1.776.067 0 .133 0 .199.001 3.254.108 6.012 2.611 6.736 5.833.028.12.054.24.078.361.024.121.046.242.066.364zm-5.894 7.779c1.222 0 2.438-.295 3.546-.853 1.109-.558 2.078-1.38 2.802-2.393.724-1.013 1.198-2.205 1.406-3.456.208-1.252.158-2.538-.15-3.765-.309-1.227-1.01-2.337-1.933-3.211-.923-.874-2.078-1.489-3.353-1.761-1.275-.272-2.601-.21-3.835.184-1.234.394-2.344.987-3.207 1.82-.863.833-1.474 1.874-1.778 3.003-.304 1.129-.301 2.32.008 3.444.31 1.125.933 2.159 1.789 3.013.856.854 1.925 1.488 3.108 1.8 1.183.312 2.431.312 3.597 0z" />
                    </svg>
                  ),
                },
              ].map((social) => (
                <a
                  key={social.name}
                  href="#"
                  aria-label={social.name}
                  className="text-white/60 hover:text-accent transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 rounded"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
