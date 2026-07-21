'use client';

import { useState } from 'react';

const CtaBanner = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Success - reset and show message
    setSubmitted(true);
    setFormData({ name: '', phone: '', message: '' });
    setErrors({});
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section className="bg-primary py-20 md:py-28">
      <div className="max-w-4xl mx-auto px-6 sm:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold font-heading text-white mb-4 tracking-heading">
            Ready to Love Your Yard Again?
          </h2>
          <p className="text-white/80 text-lg leading-relaxed">
            Get a free consultation and custom landscape design proposal with zero obligation.
          </p>
        </div>

        {/* Form or Success Message */}
        {submitted ? (
          <div className="bg-success/20 border border-success rounded-xl p-8 text-center animate-in fade-in duration-300">
            <div className="flex justify-center mb-4">
              <svg className="w-12 h-12 text-success" fill="currentColor" viewBox="0 0 24 24" strokeWidth={0}>
                <path d="M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2z" />
              </svg>
            </div>
            <h3 className="text-xl font-heading font-bold text-white mb-2">Thank You!</h3>
            <p className="text-white/90">
              We'll be in touch within 24 hours to schedule your consultation.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-white rounded-xl p-8 shadow-card">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-primary font-medium mb-2">
                  Your Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Smith"
                  className="w-full px-4 py-3 border border-[#E5E1D5] rounded-lg bg-surface focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/30 transition-all duration-300"
                />
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="block text-primary font-medium mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="(555) 234-5678"
                  className="w-full px-4 py-3 border border-[#E5E1D5] rounded-lg bg-surface focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/30 transition-all duration-300"
                />
                {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
              </div>
            </div>

            {/* Message */}
            <div className="mb-6">
              <label htmlFor="message" className="block text-primary font-medium mb-2">
                Tell Us About Your Project (optional)
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="What are you envisioning for your landscape?"
                rows="5"
                className="w-full px-4 py-3 border border-[#E5E1D5] rounded-lg bg-surface focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/30 transition-all duration-300 resize-none"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full px-6 py-3 bg-accent text-white rounded-lg font-medium hover:scale-[1.03] hover:shadow-card transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
            >
              Get Free Consultation
            </button>
          </form>
        )}
      </div>
    </section>
  );
};

export default CtaBanner;
