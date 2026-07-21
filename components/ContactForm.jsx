'use client';

import { useState } from 'react';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    projectType: '',
    message: '',
  });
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

    setSubmitted(true);
    setFormData({ name: '', phone: '', email: '', address: '', projectType: '', message: '' });
    setErrors({});
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div>
      {submitted ? (
        <div className="bg-success/20 border border-success rounded-xl p-8 text-center animate-in fade-in duration-300">
          <div className="flex justify-center mb-4">
            <svg className="w-12 h-12 text-success" fill="currentColor" viewBox="0 0 24 24" strokeWidth={0}>
              <path d="M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2z" />
            </svg>
          </div>
          <h3 className="text-xl font-heading font-bold text-primary mb-2">Thank You!</h3>
          <p className="text-secondary">
            We've received your inquiry and will contact you within 24 hours to discuss your landscape project.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name */}
          <div>
            <label htmlFor="contact-name" className="block text-primary font-heading font-bold mb-2">
              Your Name *
            </label>
            <input
              type="text"
              id="contact-name"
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
            <label htmlFor="contact-phone" className="block text-primary font-heading font-bold mb-2">
              Phone Number *
            </label>
            <input
              type="tel"
              id="contact-phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="(555) 234-5678"
              className="w-full px-4 py-3 border border-[#E5E1D5] rounded-lg bg-surface focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/30 transition-all duration-300"
            />
            {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="contact-email" className="block text-primary font-heading font-bold mb-2">
              Email (optional)
            </label>
            <input
              type="email"
              id="contact-email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="john@example.com"
              className="w-full px-4 py-3 border border-[#E5E1D5] rounded-lg bg-surface focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/30 transition-all duration-300"
            />
          </div>

          {/* Address */}
          <div>
            <label htmlFor="contact-address" className="block text-primary font-heading font-bold mb-2">
              Property Address (optional)
            </label>
            <input
              type="text"
              id="contact-address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="123 Main St, Plano, TX 75024"
              className="w-full px-4 py-3 border border-[#E5E1D5] rounded-lg bg-surface focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/30 transition-all duration-300"
            />
          </div>

          {/* Project Type */}
          <div>
            <label htmlFor="contact-project" className="block text-primary font-heading font-bold mb-2">
              Project Type
            </label>
            <select
              id="contact-project"
              name="projectType"
              value={formData.projectType}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-[#E5E1D5] rounded-lg bg-surface focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/30 transition-all duration-300"
            >
              <option value="">Select a project type</option>
              <option value="new-design">New Design</option>
              <option value="installation">Installation</option>
              <option value="maintenance">Maintenance</option>
              <option value="hardscaping">Hardscaping</option>
              <option value="other">Other</option>
            </select>
          </div>

          {/* Message */}
          <div>
            <label htmlFor="contact-message" className="block text-primary font-heading font-bold mb-2">
              Project Details (optional)
            </label>
            <textarea
              id="contact-message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us more about your landscape vision..."
              rows="6"
              className="w-full px-4 py-3 border border-[#E5E1D5] rounded-lg bg-surface focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/30 transition-all duration-300 resize-none"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full px-6 py-3 bg-accent text-white rounded-lg font-medium hover:scale-[1.03] hover:shadow-card transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
          >
            Send My Inquiry
          </button>
        </form>
      )}
    </div>
  );
};

export default ContactForm;
