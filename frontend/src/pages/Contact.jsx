import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    projectType: '',
    budget: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach((el, index) => {
      setTimeout(() => {
        el.classList.add('animate-fade-in-up');
      }, index * 100);
    });
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({
        name: '',
        email: '',
        company: '',
        projectType: '',
        budget: '',
        message: ''
      });
      
      setTimeout(() => {
        setSubmitSuccess(false);
      }, 5000);
    }, 1500);
  };

  return (
    <div className="bg-[#1a1c1b] text-white min-h-screen pt-32 pb-20">
      <div className="max-w-[87.5rem] mx-auto px-8 md:px-12">
        {/* Header */}
        <div className="mb-20 max-w-4xl">
          <h1 className="text-6xl md:text-8xl font-black uppercase mb-6 animate-text-reveal">
            Let's <span className="text-[#125CFA]">Talk</span>
          </h1>
          <p className="text-xl text-[#888680] leading-relaxed">
            Have a project in mind? We'd love to hear about it. 
            Fill out the form below and we'll get back to you within 24 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="animate-on-scroll opacity-0">
                  <label htmlFor="name" className="block text-sm font-semibold mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-[#302f2c] border border-[#302f2c] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#125CFA] smooth-transition"
                    placeholder="John Doe"
                  />
                </div>

                <div className="animate-on-scroll opacity-0 delay-100">
                  <label htmlFor="email" className="block text-sm font-semibold mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-[#302f2c] border border-[#302f2c] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#125CFA] smooth-transition"
                    placeholder="john@company.com"
                  />
                </div>
              </div>

              <div className="animate-on-scroll opacity-0 delay-200">
                <label htmlFor="company" className="block text-sm font-semibold mb-2">
                  Company
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full bg-[#302f2c] border border-[#302f2c] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#125CFA] smooth-transition"
                  placeholder="Your Company"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="animate-on-scroll opacity-0 delay-300">
                  <label htmlFor="projectType" className="block text-sm font-semibold mb-2">
                    Project Type
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    className="w-full bg-[#302f2c] border border-[#302f2c] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#125CFA] smooth-transition"
                  >
                    <option value="">Select a type</option>
                    <option value="branding">Branding</option>
                    <option value="product">Product Design</option>
                    <option value="web">Web Development</option>
                    <option value="creative">Creative Services</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="animate-on-scroll opacity-0 delay-400">
                  <label htmlFor="budget" className="block text-sm font-semibold mb-2">
                    Budget Range
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full bg-[#302f2c] border border-[#302f2c] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#125CFA] smooth-transition"
                  >
                    <option value="">Select a range</option>
                    <option value="<10k">Less than $10k</option>
                    <option value="10k-25k">$10k - $25k</option>
                    <option value="25k-50k">$25k - $50k</option>
                    <option value="50k+">$50k+</option>
                  </select>
                </div>
              </div>

              <div className="animate-on-scroll opacity-0 delay-500">
                <label htmlFor="message" className="block text-sm font-semibold mb-2">
                  Tell us about your project *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full bg-[#302f2c] border border-[#302f2c] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#125CFA] smooth-transition resize-none"
                  placeholder="Share your vision, goals, and any specific requirements..."
                />
              </div>

              <div className="animate-on-scroll opacity-0 delay-600">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#125CFA] text-white px-8 py-4 rounded-full font-semibold hover-scale smooth-transition flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <span>Sending...</span>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send size={20} />
                    </>
                  )}
                </button>
              </div>

              {submitSuccess && (
                <div className="bg-[#125CFA]/10 border border-[#125CFA] rounded-lg p-4 text-center animate-fade-in">
                  <p className="text-[#125CFA] font-semibold">
                    ✓ Message sent successfully! We'll get back to you soon.
                  </p>
                </div>
              )}
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div className="bg-[#302f2c] rounded-2xl p-8 hover-lift animate-on-scroll opacity-0">
              <div className="text-[#125CFA] mb-4">
                <Mail size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2">Email Us</h3>
              <a 
                href="mailto:hello@wormit.design" 
                className="text-[#888680] hover:text-[#125CFA] smooth-transition"
              >
                hello@wormit.design
              </a>
            </div>

            <div className="bg-[#302f2c] rounded-2xl p-8 hover-lift animate-on-scroll opacity-0 delay-100">
              <div className="text-[#125CFA] mb-4">
                <Phone size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2">Call Us</h3>
              <a 
                href="tel:+1234567890" 
                className="text-[#888680] hover:text-[#125CFA] smooth-transition"
              >
                +1 (234) 567-890
              </a>
            </div>

            <div className="bg-[#302f2c] rounded-2xl p-8 hover-lift animate-on-scroll opacity-0 delay-200">
              <div className="text-[#125CFA] mb-4">
                <MapPin size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2">Visit Us</h3>
              <p className="text-[#888680]">
                123 Design Street<br />
                Creative District<br />
                San Francisco, CA 94102
              </p>
            </div>

            <div className="bg-[#125CFA] rounded-2xl p-8 text-center animate-on-scroll opacity-0 delay-300">
              <h3 className="text-2xl font-black text-[#1a1c1b] mb-2">
                Response Time
              </h3>
              <p className="text-[#1a1c1b]/80">
                We typically respond within 24 hours on business days.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
